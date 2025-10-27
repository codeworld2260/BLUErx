import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateUserData {
  user_insert: User_Key;
}

export interface GetServiceByTypeData {
  services: ({
    id: UUIDString;
    name: string;
    description: string;
    price: number;
    duration?: string | null;
  } & Service_Key)[];
}

export interface GetServiceByTypeVariables {
  serviceType: string;
}

export interface ListProductsData {
  products: ({
    id: UUIDString;
    name: string;
    price: number;
    description: string;
  } & Product_Key)[];
}

export interface OrderItem_Key {
  id: UUIDString;
  __typename?: 'OrderItem_Key';
}

export interface Order_Key {
  id: UUIDString;
  __typename?: 'Order_Key';
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface Service_Key {
  id: UUIDString;
  __typename?: 'Service_Key';
}

export interface SubscriptionType_Key {
  id: UUIDString;
  __typename?: 'SubscriptionType_Key';
}

export interface UpdateSubscriptionAutoRenewData {
  userSubscription_update?: UserSubscription_Key | null;
}

export interface UpdateSubscriptionAutoRenewVariables {
  id: UUIDString;
  autoRenew: boolean;
}

export interface UserSubscription_Key {
  id: UUIDString;
  __typename?: 'UserSubscription_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface ListProductsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProductsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProductsData, undefined>;
  operationName: string;
}
export const listProductsRef: ListProductsRef;

export function listProducts(): QueryPromise<ListProductsData, undefined>;
export function listProducts(dc: DataConnect): QueryPromise<ListProductsData, undefined>;

interface UpdateSubscriptionAutoRenewRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSubscriptionAutoRenewVariables): MutationRef<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSubscriptionAutoRenewVariables): MutationRef<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
  operationName: string;
}
export const updateSubscriptionAutoRenewRef: UpdateSubscriptionAutoRenewRef;

export function updateSubscriptionAutoRenew(vars: UpdateSubscriptionAutoRenewVariables): MutationPromise<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
export function updateSubscriptionAutoRenew(dc: DataConnect, vars: UpdateSubscriptionAutoRenewVariables): MutationPromise<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;

interface GetServiceByTypeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetServiceByTypeVariables): QueryRef<GetServiceByTypeData, GetServiceByTypeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetServiceByTypeVariables): QueryRef<GetServiceByTypeData, GetServiceByTypeVariables>;
  operationName: string;
}
export const getServiceByTypeRef: GetServiceByTypeRef;

export function getServiceByType(vars: GetServiceByTypeVariables): QueryPromise<GetServiceByTypeData, GetServiceByTypeVariables>;
export function getServiceByType(dc: DataConnect, vars: GetServiceByTypeVariables): QueryPromise<GetServiceByTypeData, GetServiceByTypeVariables>;

