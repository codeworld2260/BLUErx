import { CreateUserData, ListProductsData, UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables, GetServiceByTypeData, GetServiceByTypeVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useListProducts(options?: useDataConnectQueryOptions<ListProductsData>): UseDataConnectQueryResult<ListProductsData, undefined>;
export function useListProducts(dc: DataConnect, options?: useDataConnectQueryOptions<ListProductsData>): UseDataConnectQueryResult<ListProductsData, undefined>;

export function useUpdateSubscriptionAutoRenew(options?: useDataConnectMutationOptions<UpdateSubscriptionAutoRenewData, FirebaseError, UpdateSubscriptionAutoRenewVariables>): UseDataConnectMutationResult<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;
export function useUpdateSubscriptionAutoRenew(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateSubscriptionAutoRenewData, FirebaseError, UpdateSubscriptionAutoRenewVariables>): UseDataConnectMutationResult<UpdateSubscriptionAutoRenewData, UpdateSubscriptionAutoRenewVariables>;

export function useGetServiceByType(vars: GetServiceByTypeVariables, options?: useDataConnectQueryOptions<GetServiceByTypeData>): UseDataConnectQueryResult<GetServiceByTypeData, GetServiceByTypeVariables>;
export function useGetServiceByType(dc: DataConnect, vars: GetServiceByTypeVariables, options?: useDataConnectQueryOptions<GetServiceByTypeData>): UseDataConnectQueryResult<GetServiceByTypeData, GetServiceByTypeVariables>;
