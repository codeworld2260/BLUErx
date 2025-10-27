const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'bluerx',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createUserRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser');
}
createUserRef.operationName = 'CreateUser';
exports.createUserRef = createUserRef;

exports.createUser = function createUser(dc) {
  return executeMutation(createUserRef(dc));
};

const listProductsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListProducts');
}
listProductsRef.operationName = 'ListProducts';
exports.listProductsRef = listProductsRef;

exports.listProducts = function listProducts(dc) {
  return executeQuery(listProductsRef(dc));
};

const updateSubscriptionAutoRenewRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateSubscriptionAutoRenew', inputVars);
}
updateSubscriptionAutoRenewRef.operationName = 'UpdateSubscriptionAutoRenew';
exports.updateSubscriptionAutoRenewRef = updateSubscriptionAutoRenewRef;

exports.updateSubscriptionAutoRenew = function updateSubscriptionAutoRenew(dcOrVars, vars) {
  return executeMutation(updateSubscriptionAutoRenewRef(dcOrVars, vars));
};

const getServiceByTypeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetServiceByType', inputVars);
}
getServiceByTypeRef.operationName = 'GetServiceByType';
exports.getServiceByTypeRef = getServiceByTypeRef;

exports.getServiceByType = function getServiceByType(dcOrVars, vars) {
  return executeQuery(getServiceByTypeRef(dcOrVars, vars));
};
