/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /**
   * A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the
   * `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO
   * 8601 standard for representation of dates and times using the Gregorian
   * calendar.This scalar is serialized to a string in ISO 8601 format and parsed
   * from a string in ISO 8601 format.
   */
  DateTimeISO: { input: any; output: any; }
};

export type Availability = {
  __typename?: 'Availability';
  day_of_week: Scalars['Int']['output'];
  from_time: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  resourceId: Scalars['Int']['output'];
  to_time: Scalars['String']['output'];
};

export type Booking = {
  __typename?: 'Booking';
  created_at: Scalars['DateTimeISO']['output'];
  from: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  resource: Resource;
  status: Scalars['String']['output'];
  to: Scalars['DateTimeISO']['output'];
  userId: Scalars['Int']['output'];
};

/** Estado actual de la reserva */
export enum BookingStatus {
  Active = 'ACTIVE',
  Cancelled = 'CANCELLED'
}

export type CreateAvailabilityInput = {
  dayOfWeek: Scalars['Int']['input'];
  fromTime: Scalars['String']['input'];
  resourceId: Scalars['Int']['input'];
  toTime: Scalars['String']['input'];
};

export type CreateBookingInput = {
  from: Scalars['DateTimeISO']['input'];
  resourceId: Scalars['Int']['input'];
  to: Scalars['DateTimeISO']['input'];
  userId: Scalars['Int']['input'];
};

export type CreateServiceInput = {
  durationMinutes: Scalars['Int']['input'];
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  resourceId: Scalars['Int']['input'];
};

export type CreateTimeBlockInput = {
  from: Scalars['DateTimeISO']['input'];
  reason: Scalars['String']['input'];
  resourceId: Scalars['Int']['input'];
  to: Scalars['DateTimeISO']['input'];
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type LoginResponse = {
  __typename?: 'LoginResponse';
  token: Scalars['String']['output'];
  user: User;
};

export type Mutation = {
  __typename?: 'Mutation';
  createAvailability: Availability;
  createBooking: Booking;
  createResource: Resource;
  createService: Service;
  createTimeBlock: TimeBlock;
  deleteAnyUser: Scalars['Boolean']['output'];
  login: LoginResponse;
  register: User;
  rescheduleBooking: Booking;
};


export type MutationCreateAvailabilityArgs = {
  data: CreateAvailabilityInput;
};


export type MutationCreateBookingArgs = {
  data: CreateBookingInput;
};


export type MutationCreateResourceArgs = {
  capacity: Scalars['Int']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};


export type MutationCreateServiceArgs = {
  data: CreateServiceInput;
};


export type MutationCreateTimeBlockArgs = {
  data: CreateTimeBlockInput;
};


export type MutationDeleteAnyUserArgs = {
  userIdToDelete: Scalars['Int']['input'];
};


export type MutationLoginArgs = {
  data: LoginInput;
};


export type MutationRegisterArgs = {
  data: RegisterInput;
};


export type MutationRescheduleBookingArgs = {
  data: RescheduleBookingInput;
};

export type Query = {
  __typename?: 'Query';
  getAllResources: Array<Resource>;
  getAllServices: Array<Service>;
  getResource?: Maybe<Resource>;
  getResourceAvailability: Array<Availability>;
  getServicesByResource: Array<Service>;
  getTimeBlocks: Array<TimeBlock>;
  getUserBookings: Array<Booking>;
  me: User;
};


export type QueryGetResourceArgs = {
  id: Scalars['Int']['input'];
};


export type QueryGetResourceAvailabilityArgs = {
  resourceId: Scalars['Int']['input'];
};


export type QueryGetServicesByResourceArgs = {
  resourceId: Scalars['Int']['input'];
};


export type QueryGetTimeBlocksArgs = {
  resourceId: Scalars['ID']['input'];
};


export type QueryGetUserBookingsArgs = {
  futureOnly?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<BookingStatus>;
  userId: Scalars['ID']['input'];
};

export type RegisterInput = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type RescheduleBookingInput = {
  bookingId: Scalars['Int']['input'];
  newFrom: Scalars['DateTimeISO']['input'];
  newTo: Scalars['DateTimeISO']['input'];
};

export type Resource = {
  __typename?: 'Resource';
  capacity: Scalars['Int']['output'];
  created_at: Scalars['DateTimeISO']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Service = {
  __typename?: 'Service';
  duration_minutes: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  price: Scalars['String']['output'];
  resourceId: Scalars['Int']['output'];
};

export type TimeBlock = {
  __typename?: 'TimeBlock';
  from: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  reason?: Maybe<Scalars['String']['output']>;
  resourceId: Scalars['Int']['output'];
  to: Scalars['DateTimeISO']['output'];
};

export type User = {
  __typename?: 'User';
  created_at: Scalars['DateTimeISO']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  role: UserRole;
};

/** Roles de usuario en el sistema */
export enum UserRole {
  Admin = 'ADMIN',
  User = 'USER'
}

export type RegisterMutationVariables = Exact<{
  data: RegisterInput;
}>;


export type RegisterMutation = { __typename?: 'Mutation', register: { __typename?: 'User', id: string, firstName: string, lastName: string, email: string } };

export type LoginMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: { __typename?: 'LoginResponse', token: string, user: { __typename?: 'User', id: string, firstName: string } } };


export const RegisterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Register"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RegisterInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"register"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<RegisterMutation, RegisterMutationVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LoginInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"token"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}}]}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;