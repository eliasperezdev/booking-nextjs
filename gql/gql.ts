/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation Register($data: RegisterInput!) {\n    register(data: $data) {\n      id\n      firstName\n      lastName\n      email\n    }\n  }\n": typeof types.RegisterDocument,
    "\n  mutation Login($data: LoginInput!) {\n    login(data: $data) {\n      token\n      user {\n        id\n        firstName\n      }\n    }\n  }\n": typeof types.LoginDocument,
    "\n  query GetResourceAvailability($resourceId: Int!) {\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week\n      from_time\n      to_time\n      resourceId\n    }\n  }\n": typeof types.GetResourceAvailabilityDocument,
    "\n  mutation CreateAvailability($data: CreateAvailabilityInput!) {\n    createAvailability(data: $data) {\n      id\n      day_of_week\n      from_time\n      to_time\n    }\n  }\n": typeof types.CreateAvailabilityDocument,
    "\n  query GetMeForBooking {\n    me {\n      id\n    }\n  }\n": typeof types.GetMeForBookingDocument,
    "\n  mutation CreateBooking($data: CreateBookingInput!) {\n    createBooking(data: $data) {\n      id\n      status\n    }\n  }\n": typeof types.CreateBookingDocument,
    "\nquery MeBookingPending {\n  meBookingPending {\n    resourceId\n    resourceName\n    resourceDescription\n    from\n    to\n    expiresIn\n  }\n}\n": typeof types.MeBookingPendingDocument,
    "\n    mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {\n      holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)\n    }\n": typeof types.HoldBookingSlotDocument,
    "\n  query GetUserBookings($futureOnly: Boolean, $status: BookingStatus) {\n    getUserBookings(futureOnly: $futureOnly, status: $status) {\n      id\n      from\n      to\n      status\n      resource {\n        id\n        name\n        capacity\n      }\n    }\n  }\n": typeof types.GetUserBookingsDocument,
    "\n  query GetCalendarData($resourceId: Int!, $blockResourceId: ID!, $from: DateTimeISO!, $to: DateTimeISO!) {\n      getBookingsByResource(resourceId: $resourceId) {\n      id\n      from\n      to\n      status\n      user {\n        firstName\n        lastName\n      }\n    }\n    getTimeBlocks(resourceId: $blockResourceId) {\n      id\n      from\n      to\n      reason\n    }\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week # 0=Domingo, 1=Lunes...\n      from_time   # \"08:00\"\n      to_time     # \"23:00\"\n    }\n  }\n": typeof types.GetCalendarDataDocument,
    "\n  mutation CreateResource($name: String!, $description: String, $capacity: Int!) {\n    createResource(name: $name, description: $description, capacity: $capacity) {\n      id\n      name\n      description\n      capacity\n    }\n  }\n": typeof types.CreateResourceDocument,
    "\n  query GetAvailableResources($data: CheckAvailabilityInput!) {\n  getAvailableResources(data: $data) {\n    capacity\n    description\n    id\n    name\n    services {\n      duration_minutes\n      id\n      name\n      price\n      resourceId\n    }\n  }\n}": typeof types.GetAvailableResourcesDocument,
    "\n    query GetAllResources {\n    getAllResources {\n        capacity\n        description\n        id\n        name\n    }\n    }\n": typeof types.GetAllResourcesDocument,
    "\n  query GetResourcesForSearch {\n    getAllResources {\n      id\n      name\n      services {\n        id\n        duration_minutes\n        price\n      }\n    }\n  }\n": typeof types.GetResourcesForSearchDocument,
    "\n  mutation CreateService($data: CreateServiceInput!) {\n    createService(data: $data) {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n": typeof types.CreateServiceDocument,
    "\n  mutation CreateTimeBlock($data: CreateTimeBlockInput!) {\n    createTimeBlock(data: $data) {\n      id\n      from\n      to\n      reason\n      resourceId\n    }\n  }\n": typeof types.CreateTimeBlockDocument,
    "\n  query GetAvailabilityResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n": typeof types.GetAvailabilityResourcesDocument,
    "\n  query GetCalendarResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n": typeof types.GetCalendarResourcesDocument,
    "\n  query GetAllServices {\n    getAllServices {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n": typeof types.GetAllServicesDocument,
    "\n  query GetResourcesList {\n    getAllResources {\n      id\n      name\n    }\n  }\n": typeof types.GetResourcesListDocument,
};
const documents: Documents = {
    "\n  mutation Register($data: RegisterInput!) {\n    register(data: $data) {\n      id\n      firstName\n      lastName\n      email\n    }\n  }\n": types.RegisterDocument,
    "\n  mutation Login($data: LoginInput!) {\n    login(data: $data) {\n      token\n      user {\n        id\n        firstName\n      }\n    }\n  }\n": types.LoginDocument,
    "\n  query GetResourceAvailability($resourceId: Int!) {\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week\n      from_time\n      to_time\n      resourceId\n    }\n  }\n": types.GetResourceAvailabilityDocument,
    "\n  mutation CreateAvailability($data: CreateAvailabilityInput!) {\n    createAvailability(data: $data) {\n      id\n      day_of_week\n      from_time\n      to_time\n    }\n  }\n": types.CreateAvailabilityDocument,
    "\n  query GetMeForBooking {\n    me {\n      id\n    }\n  }\n": types.GetMeForBookingDocument,
    "\n  mutation CreateBooking($data: CreateBookingInput!) {\n    createBooking(data: $data) {\n      id\n      status\n    }\n  }\n": types.CreateBookingDocument,
    "\nquery MeBookingPending {\n  meBookingPending {\n    resourceId\n    resourceName\n    resourceDescription\n    from\n    to\n    expiresIn\n  }\n}\n": types.MeBookingPendingDocument,
    "\n    mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {\n      holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)\n    }\n": types.HoldBookingSlotDocument,
    "\n  query GetUserBookings($futureOnly: Boolean, $status: BookingStatus) {\n    getUserBookings(futureOnly: $futureOnly, status: $status) {\n      id\n      from\n      to\n      status\n      resource {\n        id\n        name\n        capacity\n      }\n    }\n  }\n": types.GetUserBookingsDocument,
    "\n  query GetCalendarData($resourceId: Int!, $blockResourceId: ID!, $from: DateTimeISO!, $to: DateTimeISO!) {\n      getBookingsByResource(resourceId: $resourceId) {\n      id\n      from\n      to\n      status\n      user {\n        firstName\n        lastName\n      }\n    }\n    getTimeBlocks(resourceId: $blockResourceId) {\n      id\n      from\n      to\n      reason\n    }\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week # 0=Domingo, 1=Lunes...\n      from_time   # \"08:00\"\n      to_time     # \"23:00\"\n    }\n  }\n": types.GetCalendarDataDocument,
    "\n  mutation CreateResource($name: String!, $description: String, $capacity: Int!) {\n    createResource(name: $name, description: $description, capacity: $capacity) {\n      id\n      name\n      description\n      capacity\n    }\n  }\n": types.CreateResourceDocument,
    "\n  query GetAvailableResources($data: CheckAvailabilityInput!) {\n  getAvailableResources(data: $data) {\n    capacity\n    description\n    id\n    name\n    services {\n      duration_minutes\n      id\n      name\n      price\n      resourceId\n    }\n  }\n}": types.GetAvailableResourcesDocument,
    "\n    query GetAllResources {\n    getAllResources {\n        capacity\n        description\n        id\n        name\n    }\n    }\n": types.GetAllResourcesDocument,
    "\n  query GetResourcesForSearch {\n    getAllResources {\n      id\n      name\n      services {\n        id\n        duration_minutes\n        price\n      }\n    }\n  }\n": types.GetResourcesForSearchDocument,
    "\n  mutation CreateService($data: CreateServiceInput!) {\n    createService(data: $data) {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n": types.CreateServiceDocument,
    "\n  mutation CreateTimeBlock($data: CreateTimeBlockInput!) {\n    createTimeBlock(data: $data) {\n      id\n      from\n      to\n      reason\n      resourceId\n    }\n  }\n": types.CreateTimeBlockDocument,
    "\n  query GetAvailabilityResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n": types.GetAvailabilityResourcesDocument,
    "\n  query GetCalendarResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n": types.GetCalendarResourcesDocument,
    "\n  query GetAllServices {\n    getAllServices {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n": types.GetAllServicesDocument,
    "\n  query GetResourcesList {\n    getAllResources {\n      id\n      name\n    }\n  }\n": types.GetResourcesListDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Register($data: RegisterInput!) {\n    register(data: $data) {\n      id\n      firstName\n      lastName\n      email\n    }\n  }\n"): (typeof documents)["\n  mutation Register($data: RegisterInput!) {\n    register(data: $data) {\n      id\n      firstName\n      lastName\n      email\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Login($data: LoginInput!) {\n    login(data: $data) {\n      token\n      user {\n        id\n        firstName\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation Login($data: LoginInput!) {\n    login(data: $data) {\n      token\n      user {\n        id\n        firstName\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetResourceAvailability($resourceId: Int!) {\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week\n      from_time\n      to_time\n      resourceId\n    }\n  }\n"): (typeof documents)["\n  query GetResourceAvailability($resourceId: Int!) {\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week\n      from_time\n      to_time\n      resourceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateAvailability($data: CreateAvailabilityInput!) {\n    createAvailability(data: $data) {\n      id\n      day_of_week\n      from_time\n      to_time\n    }\n  }\n"): (typeof documents)["\n  mutation CreateAvailability($data: CreateAvailabilityInput!) {\n    createAvailability(data: $data) {\n      id\n      day_of_week\n      from_time\n      to_time\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMeForBooking {\n    me {\n      id\n    }\n  }\n"): (typeof documents)["\n  query GetMeForBooking {\n    me {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateBooking($data: CreateBookingInput!) {\n    createBooking(data: $data) {\n      id\n      status\n    }\n  }\n"): (typeof documents)["\n  mutation CreateBooking($data: CreateBookingInput!) {\n    createBooking(data: $data) {\n      id\n      status\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery MeBookingPending {\n  meBookingPending {\n    resourceId\n    resourceName\n    resourceDescription\n    from\n    to\n    expiresIn\n  }\n}\n"): (typeof documents)["\nquery MeBookingPending {\n  meBookingPending {\n    resourceId\n    resourceName\n    resourceDescription\n    from\n    to\n    expiresIn\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {\n      holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)\n    }\n"): (typeof documents)["\n    mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {\n      holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUserBookings($futureOnly: Boolean, $status: BookingStatus) {\n    getUserBookings(futureOnly: $futureOnly, status: $status) {\n      id\n      from\n      to\n      status\n      resource {\n        id\n        name\n        capacity\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetUserBookings($futureOnly: Boolean, $status: BookingStatus) {\n    getUserBookings(futureOnly: $futureOnly, status: $status) {\n      id\n      from\n      to\n      status\n      resource {\n        id\n        name\n        capacity\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCalendarData($resourceId: Int!, $blockResourceId: ID!, $from: DateTimeISO!, $to: DateTimeISO!) {\n      getBookingsByResource(resourceId: $resourceId) {\n      id\n      from\n      to\n      status\n      user {\n        firstName\n        lastName\n      }\n    }\n    getTimeBlocks(resourceId: $blockResourceId) {\n      id\n      from\n      to\n      reason\n    }\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week # 0=Domingo, 1=Lunes...\n      from_time   # \"08:00\"\n      to_time     # \"23:00\"\n    }\n  }\n"): (typeof documents)["\n  query GetCalendarData($resourceId: Int!, $blockResourceId: ID!, $from: DateTimeISO!, $to: DateTimeISO!) {\n      getBookingsByResource(resourceId: $resourceId) {\n      id\n      from\n      to\n      status\n      user {\n        firstName\n        lastName\n      }\n    }\n    getTimeBlocks(resourceId: $blockResourceId) {\n      id\n      from\n      to\n      reason\n    }\n    getResourceAvailability(resourceId: $resourceId) {\n      id\n      day_of_week # 0=Domingo, 1=Lunes...\n      from_time   # \"08:00\"\n      to_time     # \"23:00\"\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateResource($name: String!, $description: String, $capacity: Int!) {\n    createResource(name: $name, description: $description, capacity: $capacity) {\n      id\n      name\n      description\n      capacity\n    }\n  }\n"): (typeof documents)["\n  mutation CreateResource($name: String!, $description: String, $capacity: Int!) {\n    createResource(name: $name, description: $description, capacity: $capacity) {\n      id\n      name\n      description\n      capacity\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAvailableResources($data: CheckAvailabilityInput!) {\n  getAvailableResources(data: $data) {\n    capacity\n    description\n    id\n    name\n    services {\n      duration_minutes\n      id\n      name\n      price\n      resourceId\n    }\n  }\n}"): (typeof documents)["\n  query GetAvailableResources($data: CheckAvailabilityInput!) {\n  getAvailableResources(data: $data) {\n    capacity\n    description\n    id\n    name\n    services {\n      duration_minutes\n      id\n      name\n      price\n      resourceId\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetAllResources {\n    getAllResources {\n        capacity\n        description\n        id\n        name\n    }\n    }\n"): (typeof documents)["\n    query GetAllResources {\n    getAllResources {\n        capacity\n        description\n        id\n        name\n    }\n    }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetResourcesForSearch {\n    getAllResources {\n      id\n      name\n      services {\n        id\n        duration_minutes\n        price\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetResourcesForSearch {\n    getAllResources {\n      id\n      name\n      services {\n        id\n        duration_minutes\n        price\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateService($data: CreateServiceInput!) {\n    createService(data: $data) {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n"): (typeof documents)["\n  mutation CreateService($data: CreateServiceInput!) {\n    createService(data: $data) {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateTimeBlock($data: CreateTimeBlockInput!) {\n    createTimeBlock(data: $data) {\n      id\n      from\n      to\n      reason\n      resourceId\n    }\n  }\n"): (typeof documents)["\n  mutation CreateTimeBlock($data: CreateTimeBlockInput!) {\n    createTimeBlock(data: $data) {\n      id\n      from\n      to\n      reason\n      resourceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAvailabilityResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query GetAvailabilityResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCalendarResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query GetCalendarResources {\n    getAllResources {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllServices {\n    getAllServices {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n"): (typeof documents)["\n  query GetAllServices {\n    getAllServices {\n      id\n      name\n      duration_minutes\n      price\n      resourceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetResourcesList {\n    getAllResources {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query GetResourcesList {\n    getAllResources {\n      id\n      name\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;