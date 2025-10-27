# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListProducts*](#listproducts)
  - [*GetServiceByType*](#getservicebytype)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateSubscriptionAutoRenew*](#updatesubscriptionautorenew)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListProducts
You can execute the `ListProducts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProducts(): QueryPromise<ListProductsData, undefined>;

interface ListProductsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProductsData, undefined>;
}
export const listProductsRef: ListProductsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProducts(dc: DataConnect): QueryPromise<ListProductsData, undefined>;

interface ListProductsRef {
  ...
  (dc: DataConnect): QueryRef<ListProductsData, undefined>;
}
export const listProductsRef: ListProductsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProductsRef:
```typescript
const name = listProductsRef.operationName;
console.log(name);
```

### Variables
The `ListProducts` query has no variables.
### Return Type
Recall that executing the `ListProducts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProductsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProductsData {
  products: ({
    id: UUIDString;
    name: string;
    price: number;
    description: string;
  } & Product_Key)[];
}
```
### Using `ListProducts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProducts } from '@dataconnect/generated';


// Call the `listProducts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProducts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProducts(dataConnect);

console.log(data.products);

// Or, you can use the `Promise` API.
listProducts().then((response) => {
  const data = response.data;
  console.log(data.products);
});
```

### Using `ListProducts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProductsRef } from '@dataconnect/generated';


// Call the `listProductsRef()` function to get a reference to the query.
const ref = listProductsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProductsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.products);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.products);
});
```

## GetServiceByType
You can execute the `GetServiceByType` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getServiceByType(vars: GetServiceByTypeVariables): QueryPromise<GetServiceByTypeData, GetServiceByTypeVariables>;

interface GetServiceByTypeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetServiceByTypeVariables): QueryRef<GetServiceByTypeData, GetServiceByTypeVariables>;
}
export const getServiceByTypeRef: GetServiceByTypeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getServiceByType(dc: DataConnect, vars: GetServiceByTypeVariables): QueryPromise<GetServiceByTypeData, GetServiceByTypeVariables>;

interface GetServiceByTypeRef {
  ...
  (dc: DataConnect, vars: GetServiceByTypeVariables): QueryRef<GetServiceByTypeData, GetServiceByTypeVariables>;
}
export const getServiceByTypeRef: GetServiceByTypeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getServiceByTypeRef:
```typescript
const name = getServiceByTypeRef.operationName;
console.log(name);
```

### Variables
The `GetServiceByType` query requires an argument of type `GetServiceByTypeVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetServiceByTypeVariables {
  serviceType: string;
}
```
### Return Type
Recall that executing the `GetServiceByType` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetServiceByTypeData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetServiceByTypeData {
  services: ({
    id: UUIDString;
    name: string;
    description: string;
    price: number;
    duration?: string | null;
  } & Service_Key)[];
}
```
### Using `GetServiceByType`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getServiceByType, GetServiceByTypeVariables } from '@dataconnect/generated';

// The `GetServiceByType` query requires an argument of type `GetServiceByTypeVariables`:
const getServiceByTypeVars: GetServiceByTypeVariables = {
  serviceType: ..., 
};

// Call the `getServiceByType()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getServiceByType(getServiceByTypeVars);
// Variables can be defined inline as well.
const { data } = await getServiceByType({ serviceType: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getServiceByType(dataConnect, getServiceByTypeVars);

console.log(data.services);

// Or, you can use the `Promise` API.
getServiceByType(getServiceByTypeVars).then((response) => {
  const data = response.data;
  console.log(data.services);
});
```

### Using `GetServiceByType`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getServiceByTypeRef, GetServiceByTypeVariables } from '@dataconnect/generated';

// The `GetServiceByType` query requires an argument of type `GetServiceByTypeVariables`:
const getServiceByTypeVars: GetServiceByTypeVariables = {
  serviceType: ..., 
};

// Call the `getServiceByTypeRef()` function to get a reference to the query.
const ref = getServiceByTypeRef(getServiceByTypeVars);
// Variables can be defined inline as well.
const ref = getServiceByTypeRef({ serviceType: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getServiceByTypeRef(dataConnect, getServiceByTypeVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.services);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.services);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateSubscriptionAutoRenew
You can execute the `UpdateSubscriptionAutoRenew` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSubscriptionAutoRenew(vars: UpdateSubscriptionAutoRenewVariables): MutationPromise<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;

interface UpdateSubscriptionAutoRenewRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSubscriptionAutoRenewVariables): MutationRef<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
}
export const updateSubscriptionAutoRenewRef: UpdateSubscriptionAutoRenewRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSubscriptionAutoRenew(dc: DataConnect, vars: UpdateSubscriptionAutoRenewVariables): MutationPromise<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;

interface UpdateSubscriptionAutoRenewRef {
  ...
  (dc: DataConnect, vars: UpdateSubscriptionAutoRenewVariables): MutationRef<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
}
export const updateSubscriptionAutoRenewRef: UpdateSubscriptionAutoRenewRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSubscriptionAutoRenewRef:
```typescript
const name = updateSubscriptionAutoRenewRef.operationName;
console.log(name);
```

### Variables
The `UpdateSubscriptionAutoRenew` mutation requires an argument of type `UpdateSubscriptionAutoRenewVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSubscriptionAutoRenewVariables {
  id: UUIDString;
  autoRenew: boolean;
}
```
### Return Type
Recall that executing the `UpdateSubscriptionAutoRenew` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSubscriptionAutoRenewData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSubscriptionAutoRenewData {
  userSubscription_update?: UserSubscription_Key | null;
}
```
### Using `UpdateSubscriptionAutoRenew`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSubscriptionAutoRenew, UpdateSubscriptionAutoRenewVariables } from '@dataconnect/generated';

// The `UpdateSubscriptionAutoRenew` mutation requires an argument of type `UpdateSubscriptionAutoRenewVariables`:
const updateSubscriptionAutoRenewVars: UpdateSubscriptionAutoRenewVariables = {
  id: ..., 
  autoRenew: ..., 
};

// Call the `updateSubscriptionAutoRenew()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSubscriptionAutoRenew(updateSubscriptionAutoRenewVars);
// Variables can be defined inline as well.
const { data } = await updateSubscriptionAutoRenew({ id: ..., autoRenew: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSubscriptionAutoRenew(dataConnect, updateSubscriptionAutoRenewVars);

console.log(data.userSubscription_update);

// Or, you can use the `Promise` API.
updateSubscriptionAutoRenew(updateSubscriptionAutoRenewVars).then((response) => {
  const data = response.data;
  console.log(data.userSubscription_update);
});
```

### Using `UpdateSubscriptionAutoRenew`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSubscriptionAutoRenewRef, UpdateSubscriptionAutoRenewVariables } from '@dataconnect/generated';

// The `UpdateSubscriptionAutoRenew` mutation requires an argument of type `UpdateSubscriptionAutoRenewVariables`:
const updateSubscriptionAutoRenewVars: UpdateSubscriptionAutoRenewVariables = {
  id: ..., 
  autoRenew: ..., 
};

// Call the `updateSubscriptionAutoRenewRef()` function to get a reference to the mutation.
const ref = updateSubscriptionAutoRenewRef(updateSubscriptionAutoRenewVars);
// Variables can be defined inline as well.
const ref = updateSubscriptionAutoRenewRef({ id: ..., autoRenew: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSubscriptionAutoRenewRef(dataConnect, updateSubscriptionAutoRenewVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.userSubscription_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.userSubscription_update);
});
```

