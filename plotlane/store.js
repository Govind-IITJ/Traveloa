const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const mongoose = require('mongoose');
const id = () => crypto.randomUUID().replace(/-/g,'').slice(0,16);
const now = () => new Date().toISOString();
const roles = ['buyer','seller','intake','field','lawyer','reviewer','coordinator','finance','support','admin'];
const names = ['Ananya Sharma','Rohan Mehta','Kavya Singh','Arjun Verma','Aditi Joshi','Neha Jain','Vikram Rathore','Ishaan Gupta','Meera Shah','Platform Admin'];
const places = ['Vaishali Extension','Jagatpura','Sirsi Road','Mansarovar','Mahapura','Tonk Road','Malviya Nagar','Ajmer Road','Patrakar Colony','Sanganer','Pratap Nagar','Jhotwara','Kalwar Road','Gopalpura','New Sanganer Road','Durgapura','Gandhi Path','Muhana','Bhankrota','Kukas','Sitapura','Nirman Nagar','Shyam Nagar','Raja Park'];
const prices = [78,65,54,92,105,89,120,62,74,48,57,45,39,95,59,110,85,42,67,55,82,118,99,125];
const areas = [200,150,180,240,300,250,225,160,200,125,150,120,140,220,160,250,210,150,180,175,230,250,200,220];
const coordinates = [[26.91,75.73],[26.84,75.85],[26.93,75.69],[26.85,75.76],[26.86,75.66],[26.82,75.79],[26.85,75.81],[26.89,75.69],[26.83,75.75],[26.80,75.79],[26.81,75.83],[26.96,75.73]];
function password(value,salt=crypto.randomBytes(16).toString('hex')){return salt+':'+crypto.scryptSync(value,salt,64).toString('hex')}
function checkPassword(value,stored){try{const [salt,hash]=stored.split(':');return crypto.timingSafeEqual(Buffer.from(hash,'hex'),Buffer.from(password(value,salt).split(':')[1],'hex'))}catch{return false}}
function seed(){
  const users=roles.map((role,i)=>({id:role,name:names[i],email:role+'@example.invalid',role,verified:true,fixture:true,active:true}));
  const plots=places.map((locality,i)=>({id:'PL-'+(1042+i),sellerId:'seller',title:(i%4===0?'Corner residential plot':i%4===1?'Residential plot':i%4===2?'Road-facing plot':'Residential land')+' in '+locality,locality,area:areas[i],price:prices[i]*100000,type:'Residential',road:[30,40,25,60][i%4],facing:['East','North','West','South'][i%4],description:'Open residential land with road access near '+locality+'. Arrange a site visit to explore the location and discuss the purchase process.',image:i%12,photos:[i%12,(i+1)%12,(i+4)%12],geo:coordinates[i%12],status:'PUBLISHED',review:{date:'18 Dec 2026',findings:['Ownership record example','Planning record example','Site inspection example'],illustrative:true},created:now(),history:[{state:'PUBLISHED',by:'reviewer',at:now(),note:'Synthetic fixture'}],docs:[],fixture:true,version:1}));
  const states=['SUBMITTED','SCREENING','FIELD_ASSIGNED','LEGAL_REVIEW','PUBLICATION_REVIEW','NEEDS_INFO','REJECTED'];
  states.forEach((status,i)=>plots.push({...plots[i],id:'PL-'+(1100+i),title:'New land near '+places[i],status,review:null,photos:[i],docs:[{id:id(),name:'Sample ownership record.txt',type:'Ownership record',sample:true,content:'Illustrative ownership record. Not an official document.'}],history:[{state:status,by:'seller',at:now(),note:'Sample application'}],field:status==='LEGAL_REVIEW'||status==='PUBLICATION_REVIEW'?{road:30,notes:'Illustrative field inspection',at:now()}:null,opinion:status==='PUBLICATION_REVIEW'?{notes:'Illustrative review',at:now()}:null,assignee:status==='FIELD_ASSIGNED'?'field':null}));
  return {users,plots,saved:{buyer:['PL-1042','PL-1043']},visits:[{id:'V-102',buyerId:'buyer',plotId:'PL-1042',date:'2027-01-09',time:'10:00',status:'CONFIRMED',party:2}],purchases:[],offers:[{id:'O-203',plotId:'PL-1042',buyerId:'buyer',amount:7600000,status:'PENDING',at:now()}],threads:[{id:'C-303',plotId:'PL-1042',members:['buyer','seller','coordinator'],title:'Vaishali Extension',messages:[{id:id(),sender:'buyer',body:'Is a site visit available this weekend?',at:now()},{id:id(),sender:'seller',body:'Yes, our coordinator can arrange a visit.',at:now()}]}],tickets:[{id:'T-102',userId:'buyer',subject:'Visit arrangements',category:'Visit',status:'OPEN',messages:[{sender:'buyer',body:'Can you help confirm the meeting point?',at:now()}],at:now()}],notifications:[{id:id(),userId:'buyer',text:'Your visit to Vaishali Extension is confirmed.',href:'/account/visits',at:now(),read:false}],ledger:[],audit:[],config:{feePercent:2,feeFloor:75000,token:50000,scope:'Residential',mode:'Sandbox'},created:now()};
}
const dataDir=process.env.PLOTLANE_DATA_DIR||path.join(process.cwd(),'.plotlane-data');
let Model;
const cache=new Map(),locks=new Map();
async function init(){
  if(process.env.ATLASDB_URL){
    await mongoose.connect(process.env.ATLASDB_URL,{serverSelectionTimeoutMS:5000});
    Model=mongoose.model('PlotlaneWorkspace',new mongoose.Schema({_id:String,data:mongoose.Schema.Types.Mixed},{versionKey:false,collection:'plotlane_workspaces'}));
  }else await fs.mkdir(dataDir,{recursive:true});
}
async function load(key){
  if(!/^[a-f0-9]{16}$/.test(key))throw Error('Invalid workspace');
  if(Model){const row=await Model.findById(key).lean();return row?row.data:null}
  if(cache.has(key))return cache.get(key);
  try{const d=JSON.parse(await fs.readFile(path.join(dataDir,key+'.json'),'utf8'));cache.set(key,d);return d}catch(e){if(e.code==='ENOENT')return null;throw e}
}
async function save(key,data){
  if(Model)await Model.updateOne({_id:key},{$set:{data}},{upsert:true});
  else {const f=path.join(dataDir,key+'.json');await fs.writeFile(f+'.tmp',JSON.stringify(data));await fs.rename(f+'.tmp',f);cache.set(key,data)}
}
async function mutate(key,callback){
  const prev=locks.get(key)||Promise.resolve();
  const task=prev.catch(()=>{}).then(async()=>{const source=await load(key);if(!source)throw Error('Workspace not found');const data=structuredClone(source);const value=await callback(data);await save(key,data);return value});
  locks.set(key,task);try{return await task}finally{if(locks.get(key)===task)locks.delete(key)}
}
function notify(data,userId,text,href){data.notifications.unshift({id:id(),userId,text,href,at:now(),read:false})}
function audit(data,actor,action,entity,note=''){data.audit.unshift({id:id(),actor,action,entity,note,at:now()})}
module.exports={init,load,save,mutate,seed,id,now,roles,password,checkPassword,notify,audit};
