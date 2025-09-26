const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'climalaria',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

const createAlertRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAlert');
}
createAlertRef.operationName = 'CreateAlert';
exports.createAlertRef = createAlertRef;

exports.createAlert = function createAlert(dc) {
  return executeMutation(createAlertRef(dc));
};

const listCountiesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCounties');
}
listCountiesRef.operationName = 'ListCounties';
exports.listCountiesRef = listCountiesRef;

exports.listCounties = function listCounties(dc) {
  return executeQuery(listCountiesRef(dc));
};

const getClimateDataForCountyRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClimateDataForCounty', inputVars);
}
getClimateDataForCountyRef.operationName = 'GetClimateDataForCounty';
exports.getClimateDataForCountyRef = getClimateDataForCountyRef;

exports.getClimateDataForCounty = function getClimateDataForCounty(dcOrVars, vars) {
  return executeQuery(getClimateDataForCountyRef(dcOrVars, vars));
};

const updateUserRoleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserRole', inputVars);
}
updateUserRoleRef.operationName = 'UpdateUserRole';
exports.updateUserRoleRef = updateUserRoleRef;

exports.updateUserRole = function updateUserRole(dcOrVars, vars) {
  return executeMutation(updateUserRoleRef(dcOrVars, vars));
};
