import { CreateAlertData, ListCountiesData, GetClimateDataForCountyData, GetClimateDataForCountyVariables, UpdateUserRoleData, UpdateUserRoleVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateAlert(options?: useDataConnectMutationOptions<CreateAlertData, FirebaseError, void>): UseDataConnectMutationResult<CreateAlertData, undefined>;
export function useCreateAlert(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAlertData, FirebaseError, void>): UseDataConnectMutationResult<CreateAlertData, undefined>;

export function useListCounties(options?: useDataConnectQueryOptions<ListCountiesData>): UseDataConnectQueryResult<ListCountiesData, undefined>;
export function useListCounties(dc: DataConnect, options?: useDataConnectQueryOptions<ListCountiesData>): UseDataConnectQueryResult<ListCountiesData, undefined>;

export function useGetClimateDataForCounty(vars: GetClimateDataForCountyVariables, options?: useDataConnectQueryOptions<GetClimateDataForCountyData>): UseDataConnectQueryResult<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;
export function useGetClimateDataForCounty(dc: DataConnect, vars: GetClimateDataForCountyVariables, options?: useDataConnectQueryOptions<GetClimateDataForCountyData>): UseDataConnectQueryResult<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;

export function useUpdateUserRole(options?: useDataConnectMutationOptions<UpdateUserRoleData, FirebaseError, UpdateUserRoleVariables>): UseDataConnectMutationResult<UpdateUserRoleData, UpdateUserRoleVariables>;
export function useUpdateUserRole(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserRoleData, FirebaseError, UpdateUserRoleVariables>): UseDataConnectMutationResult<UpdateUserRoleData, UpdateUserRoleVariables>;
