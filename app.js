// The land marketplace is the default app on this branch. Original Traveloa
// remains available with TRAVELOA_LEGACY=true, or on its original branch.
if (process.env.TRAVELOA_LEGACY === 'true') require('./legacy-app');
else require('./plotlane/server');
