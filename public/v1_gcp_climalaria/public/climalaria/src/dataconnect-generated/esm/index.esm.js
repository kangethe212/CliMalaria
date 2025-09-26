import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'climalaria',
  location: 'us-central1'
};

export const createAlertRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAlert');
}
createAlertRef.operationName = 'CreateAlert';

export function createAlert(dc) {
  return executeMutation(createAlertRef(dc));
}

export const listCountiesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCounties');
}
listCountiesRef.operationName = 'ListCounties';

export function listCounties(dc) {
  return executeQuery(listCountiesRef(dc));
}

export const getClimateDataForCountyRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClimateDataForCounty', inputVars);
}
getClimateDataForCountyRef.operationName = 'GetClimateDataForCounty';

export function getClimateDataForCounty(dcOrVars, vars) {
  return executeQuery(getClimateDataForCountyRef(dcOrVars, vars));
}

export const updateUserRoleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserRole', inputVars);
}
updateUserRoleRef.operationName = 'UpdateUserRole';

export function updateUserRole(dcOrVars, vars) {
  return executeMutation(updateUserRoleRef(dcOrVars, vars));
}

