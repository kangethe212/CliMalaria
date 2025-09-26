import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Alert_Key {
  id: UUIDString;
  __typename?: 'Alert_Key';
}

export interface ClimateData_Key {
  id: UUIDString;
  __typename?: 'ClimateData_Key';
}

export interface County_Key {
  id: UUIDString;
  __typename?: 'County_Key';
}

export interface CreateAlertData {
  alert_insert: Alert_Key;
}

export interface GetClimateDataForCountyData {
  climateDatas: ({
    id: UUIDString;
    recordDate: DateString;
    temperature: number;
    rainfall: number;
    humidity: number;
  } & ClimateData_Key)[];
}

export interface GetClimateDataForCountyVariables {
  countyId: UUIDString;
}

export interface HistoricalMalariaData_Key {
  id: UUIDString;
  __typename?: 'HistoricalMalariaData_Key';
}

export interface ListCountiesData {
  counties: ({
    id: UUIDString;
    name: string;
    countyCode: string;
  } & County_Key)[];
}

export interface MalariaPrediction_Key {
  id: UUIDString;
  __typename?: 'MalariaPrediction_Key';
}

export interface UpdateUserRoleData {
  userModel_update?: UserModel_Key | null;
}

export interface UpdateUserRoleVariables {
  userId: UUIDString;
  role: string;
}

export interface UserModel_Key {
  id: UUIDString;
  __typename?: 'UserModel_Key';
}

interface CreateAlertRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateAlertData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateAlertData, undefined>;
  operationName: string;
}
export const createAlertRef: CreateAlertRef;

export function createAlert(): MutationPromise<CreateAlertData, undefined>;
export function createAlert(dc: DataConnect): MutationPromise<CreateAlertData, undefined>;

interface ListCountiesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCountiesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCountiesData, undefined>;
  operationName: string;
}
export const listCountiesRef: ListCountiesRef;

export function listCounties(): QueryPromise<ListCountiesData, undefined>;
export function listCounties(dc: DataConnect): QueryPromise<ListCountiesData, undefined>;

interface GetClimateDataForCountyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClimateDataForCountyVariables): QueryRef<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClimateDataForCountyVariables): QueryRef<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;
  operationName: string;
}
export const getClimateDataForCountyRef: GetClimateDataForCountyRef;

export function getClimateDataForCounty(vars: GetClimateDataForCountyVariables): QueryPromise<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;
export function getClimateDataForCounty(dc: DataConnect, vars: GetClimateDataForCountyVariables): QueryPromise<GetClimateDataForCountyData, GetClimateDataForCountyVariables>;

interface UpdateUserRoleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserRoleVariables): MutationRef<UpdateUserRoleData, UpdateUserRoleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserRoleVariables): MutationRef<UpdateUserRoleData, UpdateUserRoleVariables>;
  operationName: string;
}
export const updateUserRoleRef: UpdateUserRoleRef;

export function updateUserRole(vars: UpdateUserRoleVariables): MutationPromise<UpdateUserRoleData, UpdateUserRoleVariables>;
export function updateUserRole(dc: DataConnect, vars: UpdateUserRoleVariables): MutationPromise<UpdateUserRoleData, UpdateUserRoleVariables>;

