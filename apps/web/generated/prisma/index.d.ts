
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Team
 * 
 */
export type Team = $Result.DefaultSelection<Prisma.$TeamPayload>
/**
 * Model TeamPick
 * One token in one role slot of a team. Teams created before roles existed have none.
 */
export type TeamPick = $Result.DefaultSelection<Prisma.$TeamPickPayload>
/**
 * Model Contest
 * 
 */
export type Contest = $Result.DefaultSelection<Prisma.$ContestPayload>
/**
 * Model ContestToken
 * 
 */
export type ContestToken = $Result.DefaultSelection<Prisma.$ContestTokenPayload>
/**
 * Model ContestEntry
 * 
 */
export type ContestEntry = $Result.DefaultSelection<Prisma.$ContestEntryPayload>
/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>
/**
 * Model Run
 * One match. Its status is not stored: it is DRAFTING before startsAt, LIVE
 * until endsAt, and ENDED after. Scores are calculated from price candles.
 */
export type Run = $Result.DefaultSelection<Prisma.$RunPayload>
/**
 * Model RunToken
 * A token on a Run's board, frozen when the Run is created.
 */
export type RunToken = $Result.DefaultSelection<Prisma.$RunTokenPayload>
/**
 * Model RunEntry
 * One squad in a Run. House bots and anonymous Time Machine players have no user.
 */
export type RunEntry = $Result.DefaultSelection<Prisma.$RunEntryPayload>
/**
 * Model RunPick
 * 
 */
export type RunPick = $Result.DefaultSelection<Prisma.$RunPickPayload>
/**
 * Model RunPayment
 * 
 */
export type RunPayment = $Result.DefaultSelection<Prisma.$RunPaymentPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const TeamRole: {
  ALPHA: 'ALPHA',
  MOONSHOT: 'MOONSHOT',
  ANCHOR: 'ANCHOR',
  HEDGE: 'HEDGE',
  VOLUME_HUNTER: 'VOLUME_HUNTER',
  SNIPER: 'SNIPER',
  NARRATIVE: 'NARRATIVE'
};

export type TeamRole = (typeof TeamRole)[keyof typeof TeamRole]


export const ContestFormat: {
  MINI: 'MINI',
  VOLLEY: 'VOLLEY',
  FULL: 'FULL'
};

export type ContestFormat = (typeof ContestFormat)[keyof typeof ContestFormat]


export const ContestStatus: {
  UPCOMING: 'UPCOMING',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

export type ContestStatus = (typeof ContestStatus)[keyof typeof ContestStatus]


export const TransactionStatus: {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  FAILED: 'FAILED'
};

export type TransactionStatus = (typeof TransactionStatus)[keyof typeof TransactionStatus]


export const RunFormat: {
  LOBBY: 'LOBBY',
  DUEL: 'DUEL',
  DAILY: 'DAILY',
  PRACTICE: 'PRACTICE'
};

export type RunFormat = (typeof RunFormat)[keyof typeof RunFormat]


export const RunTheme: {
  CLASSIC: 'CLASSIC',
  MICRO_CAPS: 'MICRO_CAPS',
  HOT_HANDS: 'HOT_HANDS',
  PUMP_GRADS: 'PUMP_GRADS',
  COMEBACK: 'COMEBACK',
  SURVIVORS: 'SURVIVORS',
  FRESH: 'FRESH'
};

export type RunTheme = (typeof RunTheme)[keyof typeof RunTheme]


export const RunPickRole: {
  NONE: 'NONE',
  CAPTAIN: 'CAPTAIN',
  SHORT: 'SHORT'
};

export type RunPickRole = (typeof RunPickRole)[keyof typeof RunPickRole]


export const RunPickEnd: {
  TAKE_PROFIT: 'TAKE_PROFIT',
  SWAPPED_OUT: 'SWAPPED_OUT'
};

export type RunPickEnd = (typeof RunPickEnd)[keyof typeof RunPickEnd]


export const RunTokenSource: {
  TRENDING: 'TRENDING',
  NEW: 'NEW',
  MOVER: 'MOVER'
};

export type RunTokenSource = (typeof RunTokenSource)[keyof typeof RunTokenSource]

}

export type TeamRole = $Enums.TeamRole

export const TeamRole: typeof $Enums.TeamRole

export type ContestFormat = $Enums.ContestFormat

export const ContestFormat: typeof $Enums.ContestFormat

export type ContestStatus = $Enums.ContestStatus

export const ContestStatus: typeof $Enums.ContestStatus

export type TransactionStatus = $Enums.TransactionStatus

export const TransactionStatus: typeof $Enums.TransactionStatus

export type RunFormat = $Enums.RunFormat

export const RunFormat: typeof $Enums.RunFormat

export type RunTheme = $Enums.RunTheme

export const RunTheme: typeof $Enums.RunTheme

export type RunPickRole = $Enums.RunPickRole

export const RunPickRole: typeof $Enums.RunPickRole

export type RunPickEnd = $Enums.RunPickEnd

export const RunPickEnd: typeof $Enums.RunPickEnd

export type RunTokenSource = $Enums.RunTokenSource

export const RunTokenSource: typeof $Enums.RunTokenSource

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.team`: Exposes CRUD operations for the **Team** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Teams
    * const teams = await prisma.team.findMany()
    * ```
    */
  get team(): Prisma.TeamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.teamPick`: Exposes CRUD operations for the **TeamPick** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TeamPicks
    * const teamPicks = await prisma.teamPick.findMany()
    * ```
    */
  get teamPick(): Prisma.TeamPickDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contest`: Exposes CRUD operations for the **Contest** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contests
    * const contests = await prisma.contest.findMany()
    * ```
    */
  get contest(): Prisma.ContestDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contestToken`: Exposes CRUD operations for the **ContestToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ContestTokens
    * const contestTokens = await prisma.contestToken.findMany()
    * ```
    */
  get contestToken(): Prisma.ContestTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contestEntry`: Exposes CRUD operations for the **ContestEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ContestEntries
    * const contestEntries = await prisma.contestEntry.findMany()
    * ```
    */
  get contestEntry(): Prisma.ContestEntryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.run`: Exposes CRUD operations for the **Run** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Runs
    * const runs = await prisma.run.findMany()
    * ```
    */
  get run(): Prisma.RunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.runToken`: Exposes CRUD operations for the **RunToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RunTokens
    * const runTokens = await prisma.runToken.findMany()
    * ```
    */
  get runToken(): Prisma.RunTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.runEntry`: Exposes CRUD operations for the **RunEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RunEntries
    * const runEntries = await prisma.runEntry.findMany()
    * ```
    */
  get runEntry(): Prisma.RunEntryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.runPick`: Exposes CRUD operations for the **RunPick** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RunPicks
    * const runPicks = await prisma.runPick.findMany()
    * ```
    */
  get runPick(): Prisma.RunPickDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.runPayment`: Exposes CRUD operations for the **RunPayment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RunPayments
    * const runPayments = await prisma.runPayment.findMany()
    * ```
    */
  get runPayment(): Prisma.RunPaymentDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Team: 'Team',
    TeamPick: 'TeamPick',
    Contest: 'Contest',
    ContestToken: 'ContestToken',
    ContestEntry: 'ContestEntry',
    Transaction: 'Transaction',
    Run: 'Run',
    RunToken: 'RunToken',
    RunEntry: 'RunEntry',
    RunPick: 'RunPick',
    RunPayment: 'RunPayment'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "team" | "teamPick" | "contest" | "contestToken" | "contestEntry" | "transaction" | "run" | "runToken" | "runEntry" | "runPick" | "runPayment"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Team: {
        payload: Prisma.$TeamPayload<ExtArgs>
        fields: Prisma.TeamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findFirst: {
            args: Prisma.TeamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findMany: {
            args: Prisma.TeamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          create: {
            args: Prisma.TeamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          createMany: {
            args: Prisma.TeamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          delete: {
            args: Prisma.TeamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          update: {
            args: Prisma.TeamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          deleteMany: {
            args: Prisma.TeamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          upsert: {
            args: Prisma.TeamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          aggregate: {
            args: Prisma.TeamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeam>
          }
          groupBy: {
            args: Prisma.TeamGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamCountArgs<ExtArgs>
            result: $Utils.Optional<TeamCountAggregateOutputType> | number
          }
        }
      }
      TeamPick: {
        payload: Prisma.$TeamPickPayload<ExtArgs>
        fields: Prisma.TeamPickFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamPickFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamPickFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          findFirst: {
            args: Prisma.TeamPickFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamPickFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          findMany: {
            args: Prisma.TeamPickFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>[]
          }
          create: {
            args: Prisma.TeamPickCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          createMany: {
            args: Prisma.TeamPickCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamPickCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>[]
          }
          delete: {
            args: Prisma.TeamPickDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          update: {
            args: Prisma.TeamPickUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          deleteMany: {
            args: Prisma.TeamPickDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamPickUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamPickUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>[]
          }
          upsert: {
            args: Prisma.TeamPickUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPickPayload>
          }
          aggregate: {
            args: Prisma.TeamPickAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeamPick>
          }
          groupBy: {
            args: Prisma.TeamPickGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamPickGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamPickCountArgs<ExtArgs>
            result: $Utils.Optional<TeamPickCountAggregateOutputType> | number
          }
        }
      }
      Contest: {
        payload: Prisma.$ContestPayload<ExtArgs>
        fields: Prisma.ContestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          findFirst: {
            args: Prisma.ContestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          findMany: {
            args: Prisma.ContestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>[]
          }
          create: {
            args: Prisma.ContestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          createMany: {
            args: Prisma.ContestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>[]
          }
          delete: {
            args: Prisma.ContestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          update: {
            args: Prisma.ContestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          deleteMany: {
            args: Prisma.ContestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ContestUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>[]
          }
          upsert: {
            args: Prisma.ContestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestPayload>
          }
          aggregate: {
            args: Prisma.ContestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContest>
          }
          groupBy: {
            args: Prisma.ContestGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContestGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContestCountArgs<ExtArgs>
            result: $Utils.Optional<ContestCountAggregateOutputType> | number
          }
        }
      }
      ContestToken: {
        payload: Prisma.$ContestTokenPayload<ExtArgs>
        fields: Prisma.ContestTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContestTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContestTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          findFirst: {
            args: Prisma.ContestTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContestTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          findMany: {
            args: Prisma.ContestTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>[]
          }
          create: {
            args: Prisma.ContestTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          createMany: {
            args: Prisma.ContestTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContestTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>[]
          }
          delete: {
            args: Prisma.ContestTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          update: {
            args: Prisma.ContestTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          deleteMany: {
            args: Prisma.ContestTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContestTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ContestTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>[]
          }
          upsert: {
            args: Prisma.ContestTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestTokenPayload>
          }
          aggregate: {
            args: Prisma.ContestTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContestToken>
          }
          groupBy: {
            args: Prisma.ContestTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContestTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContestTokenCountArgs<ExtArgs>
            result: $Utils.Optional<ContestTokenCountAggregateOutputType> | number
          }
        }
      }
      ContestEntry: {
        payload: Prisma.$ContestEntryPayload<ExtArgs>
        fields: Prisma.ContestEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContestEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContestEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          findFirst: {
            args: Prisma.ContestEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContestEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          findMany: {
            args: Prisma.ContestEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>[]
          }
          create: {
            args: Prisma.ContestEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          createMany: {
            args: Prisma.ContestEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContestEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>[]
          }
          delete: {
            args: Prisma.ContestEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          update: {
            args: Prisma.ContestEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          deleteMany: {
            args: Prisma.ContestEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContestEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ContestEntryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>[]
          }
          upsert: {
            args: Prisma.ContestEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContestEntryPayload>
          }
          aggregate: {
            args: Prisma.ContestEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContestEntry>
          }
          groupBy: {
            args: Prisma.ContestEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContestEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContestEntryCountArgs<ExtArgs>
            result: $Utils.Optional<ContestEntryCountAggregateOutputType> | number
          }
        }
      }
      Transaction: {
        payload: Prisma.$TransactionPayload<ExtArgs>
        fields: Prisma.TransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findFirst: {
            args: Prisma.TransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findMany: {
            args: Prisma.TransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          create: {
            args: Prisma.TransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          createMany: {
            args: Prisma.TransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          delete: {
            args: Prisma.TransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          update: {
            args: Prisma.TransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          deleteMany: {
            args: Prisma.TransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          upsert: {
            args: Prisma.TransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          aggregate: {
            args: Prisma.TransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction>
          }
          groupBy: {
            args: Prisma.TransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCountAggregateOutputType> | number
          }
        }
      }
      Run: {
        payload: Prisma.$RunPayload<ExtArgs>
        fields: Prisma.RunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          findFirst: {
            args: Prisma.RunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          findMany: {
            args: Prisma.RunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>[]
          }
          create: {
            args: Prisma.RunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          createMany: {
            args: Prisma.RunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>[]
          }
          delete: {
            args: Prisma.RunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          update: {
            args: Prisma.RunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          deleteMany: {
            args: Prisma.RunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>[]
          }
          upsert: {
            args: Prisma.RunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPayload>
          }
          aggregate: {
            args: Prisma.RunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRun>
          }
          groupBy: {
            args: Prisma.RunGroupByArgs<ExtArgs>
            result: $Utils.Optional<RunGroupByOutputType>[]
          }
          count: {
            args: Prisma.RunCountArgs<ExtArgs>
            result: $Utils.Optional<RunCountAggregateOutputType> | number
          }
        }
      }
      RunToken: {
        payload: Prisma.$RunTokenPayload<ExtArgs>
        fields: Prisma.RunTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RunTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RunTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          findFirst: {
            args: Prisma.RunTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RunTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          findMany: {
            args: Prisma.RunTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>[]
          }
          create: {
            args: Prisma.RunTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          createMany: {
            args: Prisma.RunTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RunTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>[]
          }
          delete: {
            args: Prisma.RunTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          update: {
            args: Prisma.RunTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          deleteMany: {
            args: Prisma.RunTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RunTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RunTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>[]
          }
          upsert: {
            args: Prisma.RunTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunTokenPayload>
          }
          aggregate: {
            args: Prisma.RunTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRunToken>
          }
          groupBy: {
            args: Prisma.RunTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<RunTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.RunTokenCountArgs<ExtArgs>
            result: $Utils.Optional<RunTokenCountAggregateOutputType> | number
          }
        }
      }
      RunEntry: {
        payload: Prisma.$RunEntryPayload<ExtArgs>
        fields: Prisma.RunEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RunEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RunEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          findFirst: {
            args: Prisma.RunEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RunEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          findMany: {
            args: Prisma.RunEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>[]
          }
          create: {
            args: Prisma.RunEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          createMany: {
            args: Prisma.RunEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RunEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>[]
          }
          delete: {
            args: Prisma.RunEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          update: {
            args: Prisma.RunEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          deleteMany: {
            args: Prisma.RunEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RunEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RunEntryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>[]
          }
          upsert: {
            args: Prisma.RunEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunEntryPayload>
          }
          aggregate: {
            args: Prisma.RunEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRunEntry>
          }
          groupBy: {
            args: Prisma.RunEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RunEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RunEntryCountArgs<ExtArgs>
            result: $Utils.Optional<RunEntryCountAggregateOutputType> | number
          }
        }
      }
      RunPick: {
        payload: Prisma.$RunPickPayload<ExtArgs>
        fields: Prisma.RunPickFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RunPickFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RunPickFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          findFirst: {
            args: Prisma.RunPickFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RunPickFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          findMany: {
            args: Prisma.RunPickFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>[]
          }
          create: {
            args: Prisma.RunPickCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          createMany: {
            args: Prisma.RunPickCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RunPickCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>[]
          }
          delete: {
            args: Prisma.RunPickDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          update: {
            args: Prisma.RunPickUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          deleteMany: {
            args: Prisma.RunPickDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RunPickUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RunPickUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>[]
          }
          upsert: {
            args: Prisma.RunPickUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPickPayload>
          }
          aggregate: {
            args: Prisma.RunPickAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRunPick>
          }
          groupBy: {
            args: Prisma.RunPickGroupByArgs<ExtArgs>
            result: $Utils.Optional<RunPickGroupByOutputType>[]
          }
          count: {
            args: Prisma.RunPickCountArgs<ExtArgs>
            result: $Utils.Optional<RunPickCountAggregateOutputType> | number
          }
        }
      }
      RunPayment: {
        payload: Prisma.$RunPaymentPayload<ExtArgs>
        fields: Prisma.RunPaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RunPaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RunPaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          findFirst: {
            args: Prisma.RunPaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RunPaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          findMany: {
            args: Prisma.RunPaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>[]
          }
          create: {
            args: Prisma.RunPaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          createMany: {
            args: Prisma.RunPaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RunPaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>[]
          }
          delete: {
            args: Prisma.RunPaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          update: {
            args: Prisma.RunPaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          deleteMany: {
            args: Prisma.RunPaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RunPaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RunPaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>[]
          }
          upsert: {
            args: Prisma.RunPaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RunPaymentPayload>
          }
          aggregate: {
            args: Prisma.RunPaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRunPayment>
          }
          groupBy: {
            args: Prisma.RunPaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<RunPaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.RunPaymentCountArgs<ExtArgs>
            result: $Utils.Optional<RunPaymentCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    team?: TeamOmit
    teamPick?: TeamPickOmit
    contest?: ContestOmit
    contestToken?: ContestTokenOmit
    contestEntry?: ContestEntryOmit
    transaction?: TransactionOmit
    run?: RunOmit
    runToken?: RunTokenOmit
    runEntry?: RunEntryOmit
    runPick?: RunPickOmit
    runPayment?: RunPaymentOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    teams: number
    transactions: number
    runEntries: number
    runPayments: number
    createdRuns: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teams?: boolean | UserCountOutputTypeCountTeamsArgs
    transactions?: boolean | UserCountOutputTypeCountTransactionsArgs
    runEntries?: boolean | UserCountOutputTypeCountRunEntriesArgs
    runPayments?: boolean | UserCountOutputTypeCountRunPaymentsArgs
    createdRuns?: boolean | UserCountOutputTypeCountCreatedRunsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTeamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRunEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunEntryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRunPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPaymentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCreatedRunsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunWhereInput
  }


  /**
   * Count Type TeamCountOutputType
   */

  export type TeamCountOutputType = {
    contestEntries: number
    picks: number
  }

  export type TeamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contestEntries?: boolean | TeamCountOutputTypeCountContestEntriesArgs
    picks?: boolean | TeamCountOutputTypeCountPicksArgs
  }

  // Custom InputTypes
  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamCountOutputType
     */
    select?: TeamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountContestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestEntryWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountPicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamPickWhereInput
  }


  /**
   * Count Type ContestCountOutputType
   */

  export type ContestCountOutputType = {
    contestTokens: number
    contestEntries: number
  }

  export type ContestCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contestTokens?: boolean | ContestCountOutputTypeCountContestTokensArgs
    contestEntries?: boolean | ContestCountOutputTypeCountContestEntriesArgs
  }

  // Custom InputTypes
  /**
   * ContestCountOutputType without action
   */
  export type ContestCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestCountOutputType
     */
    select?: ContestCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContestCountOutputType without action
   */
  export type ContestCountOutputTypeCountContestTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestTokenWhereInput
  }

  /**
   * ContestCountOutputType without action
   */
  export type ContestCountOutputTypeCountContestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestEntryWhereInput
  }


  /**
   * Count Type RunCountOutputType
   */

  export type RunCountOutputType = {
    payments: number
    tokens: number
    entries: number
  }

  export type RunCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | RunCountOutputTypeCountPaymentsArgs
    tokens?: boolean | RunCountOutputTypeCountTokensArgs
    entries?: boolean | RunCountOutputTypeCountEntriesArgs
  }

  // Custom InputTypes
  /**
   * RunCountOutputType without action
   */
  export type RunCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunCountOutputType
     */
    select?: RunCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RunCountOutputType without action
   */
  export type RunCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPaymentWhereInput
  }

  /**
   * RunCountOutputType without action
   */
  export type RunCountOutputTypeCountTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunTokenWhereInput
  }

  /**
   * RunCountOutputType without action
   */
  export type RunCountOutputTypeCountEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunEntryWhereInput
  }


  /**
   * Count Type RunTokenCountOutputType
   */

  export type RunTokenCountOutputType = {
    picks: number
  }

  export type RunTokenCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    picks?: boolean | RunTokenCountOutputTypeCountPicksArgs
  }

  // Custom InputTypes
  /**
   * RunTokenCountOutputType without action
   */
  export type RunTokenCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunTokenCountOutputType
     */
    select?: RunTokenCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RunTokenCountOutputType without action
   */
  export type RunTokenCountOutputTypeCountPicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPickWhereInput
  }


  /**
   * Count Type RunEntryCountOutputType
   */

  export type RunEntryCountOutputType = {
    picks: number
  }

  export type RunEntryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    picks?: boolean | RunEntryCountOutputTypeCountPicksArgs
  }

  // Custom InputTypes
  /**
   * RunEntryCountOutputType without action
   */
  export type RunEntryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntryCountOutputType
     */
    select?: RunEntryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RunEntryCountOutputType without action
   */
  export type RunEntryCountOutputTypeCountPicksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPickWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    privyId: string | null
    walletAddress: string | null
    userName: string | null
    email: string | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    privyId: string | null
    walletAddress: string | null
    userName: string | null
    email: string | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    privyId: number
    walletAddress: number
    userName: number
    email: number
    avatarUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    privyId?: true
    walletAddress?: true
    userName?: true
    email?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    privyId?: true
    walletAddress?: true
    userName?: true
    email?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    privyId?: true
    walletAddress?: true
    userName?: true
    email?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    privyId: string
    walletAddress: string
    userName: string | null
    email: string | null
    avatarUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    privyId?: boolean
    walletAddress?: boolean
    userName?: boolean
    email?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    teams?: boolean | User$teamsArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
    runEntries?: boolean | User$runEntriesArgs<ExtArgs>
    runPayments?: boolean | User$runPaymentsArgs<ExtArgs>
    createdRuns?: boolean | User$createdRunsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    privyId?: boolean
    walletAddress?: boolean
    userName?: boolean
    email?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    privyId?: boolean
    walletAddress?: boolean
    userName?: boolean
    email?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    privyId?: boolean
    walletAddress?: boolean
    userName?: boolean
    email?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "privyId" | "walletAddress" | "userName" | "email" | "avatarUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teams?: boolean | User$teamsArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
    runEntries?: boolean | User$runEntriesArgs<ExtArgs>
    runPayments?: boolean | User$runPaymentsArgs<ExtArgs>
    createdRuns?: boolean | User$createdRunsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      teams: Prisma.$TeamPayload<ExtArgs>[]
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
      runEntries: Prisma.$RunEntryPayload<ExtArgs>[]
      runPayments: Prisma.$RunPaymentPayload<ExtArgs>[]
      createdRuns: Prisma.$RunPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      privyId: string
      walletAddress: string
      userName: string | null
      email: string | null
      avatarUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    teams<T extends User$teamsArgs<ExtArgs> = {}>(args?: Subset<T, User$teamsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends User$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, User$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    runEntries<T extends User$runEntriesArgs<ExtArgs> = {}>(args?: Subset<T, User$runEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    runPayments<T extends User$runPaymentsArgs<ExtArgs> = {}>(args?: Subset<T, User$runPaymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    createdRuns<T extends User$createdRunsArgs<ExtArgs> = {}>(args?: Subset<T, User$createdRunsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly privyId: FieldRef<"User", 'String'>
    readonly walletAddress: FieldRef<"User", 'String'>
    readonly userName: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.teams
   */
  export type User$teamsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    where?: TeamWhereInput
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    cursor?: TeamWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * User.transactions
   */
  export type User$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * User.runEntries
   */
  export type User$runEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    where?: RunEntryWhereInput
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    cursor?: RunEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunEntryScalarFieldEnum | RunEntryScalarFieldEnum[]
  }

  /**
   * User.runPayments
   */
  export type User$runPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    where?: RunPaymentWhereInput
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    cursor?: RunPaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunPaymentScalarFieldEnum | RunPaymentScalarFieldEnum[]
  }

  /**
   * User.createdRuns
   */
  export type User$createdRunsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    where?: RunWhereInput
    orderBy?: RunOrderByWithRelationInput | RunOrderByWithRelationInput[]
    cursor?: RunWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunScalarFieldEnum | RunScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Team
   */

  export type AggregateTeam = {
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  export type TeamMinAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    format: $Enums.ContestFormat | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeamMaxAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    format: $Enums.ContestFormat | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeamCountAggregateOutputType = {
    id: number
    name: number
    userId: number
    coinGeckoIds: number
    format: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TeamMinAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    format?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeamMaxAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    format?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeamCountAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    coinGeckoIds?: true
    format?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TeamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Team to aggregate.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Teams
    **/
    _count?: true | TeamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamMaxAggregateInputType
  }

  export type GetTeamAggregateType<T extends TeamAggregateArgs> = {
        [P in keyof T & keyof AggregateTeam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeam[P]>
      : GetScalarType<T[P], AggregateTeam[P]>
  }




  export type TeamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamWhereInput
    orderBy?: TeamOrderByWithAggregationInput | TeamOrderByWithAggregationInput[]
    by: TeamScalarFieldEnum[] | TeamScalarFieldEnum
    having?: TeamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamCountAggregateInputType | true
    _min?: TeamMinAggregateInputType
    _max?: TeamMaxAggregateInputType
  }

  export type TeamGroupByOutputType = {
    id: string
    name: string
    userId: string
    coinGeckoIds: string[]
    format: $Enums.ContestFormat
    createdAt: Date
    updatedAt: Date
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  type GetTeamGroupByPayload<T extends TeamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamGroupByOutputType[P]>
            : GetScalarType<T[P], TeamGroupByOutputType[P]>
        }
      >
    >


  export type TeamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    coinGeckoIds?: boolean
    format?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    transaction?: boolean | Team$transactionArgs<ExtArgs>
    contestEntries?: boolean | Team$contestEntriesArgs<ExtArgs>
    picks?: boolean | Team$picksArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    coinGeckoIds?: boolean
    format?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    coinGeckoIds?: boolean
    format?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectScalar = {
    id?: boolean
    name?: boolean
    userId?: boolean
    coinGeckoIds?: boolean
    format?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TeamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "userId" | "coinGeckoIds" | "format" | "createdAt" | "updatedAt", ExtArgs["result"]["team"]>
  export type TeamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    transaction?: boolean | Team$transactionArgs<ExtArgs>
    contestEntries?: boolean | Team$contestEntriesArgs<ExtArgs>
    picks?: boolean | Team$picksArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TeamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type TeamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $TeamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Team"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      transaction: Prisma.$TransactionPayload<ExtArgs> | null
      contestEntries: Prisma.$ContestEntryPayload<ExtArgs>[]
      picks: Prisma.$TeamPickPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      userId: string
      coinGeckoIds: string[]
      format: $Enums.ContestFormat
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["team"]>
    composites: {}
  }

  type TeamGetPayload<S extends boolean | null | undefined | TeamDefaultArgs> = $Result.GetResult<Prisma.$TeamPayload, S>

  type TeamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamCountAggregateInputType | true
    }

  export interface TeamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Team'], meta: { name: 'Team' } }
    /**
     * Find zero or one Team that matches the filter.
     * @param {TeamFindUniqueArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamFindUniqueArgs>(args: SelectSubset<T, TeamFindUniqueArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Team that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamFindUniqueOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamFindFirstArgs>(args?: SelectSubset<T, TeamFindFirstArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Teams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teams
     * const teams = await prisma.team.findMany()
     * 
     * // Get first 10 Teams
     * const teams = await prisma.team.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teamWithIdOnly = await prisma.team.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeamFindManyArgs>(args?: SelectSubset<T, TeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Team.
     * @param {TeamCreateArgs} args - Arguments to create a Team.
     * @example
     * // Create one Team
     * const Team = await prisma.team.create({
     *   data: {
     *     // ... data to create a Team
     *   }
     * })
     * 
     */
    create<T extends TeamCreateArgs>(args: SelectSubset<T, TeamCreateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Teams.
     * @param {TeamCreateManyArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamCreateManyArgs>(args?: SelectSubset<T, TeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Teams and returns the data saved in the database.
     * @param {TeamCreateManyAndReturnArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Team.
     * @param {TeamDeleteArgs} args - Arguments to delete one Team.
     * @example
     * // Delete one Team
     * const Team = await prisma.team.delete({
     *   where: {
     *     // ... filter to delete one Team
     *   }
     * })
     * 
     */
    delete<T extends TeamDeleteArgs>(args: SelectSubset<T, TeamDeleteArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Team.
     * @param {TeamUpdateArgs} args - Arguments to update one Team.
     * @example
     * // Update one Team
     * const team = await prisma.team.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamUpdateArgs>(args: SelectSubset<T, TeamUpdateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Teams.
     * @param {TeamDeleteManyArgs} args - Arguments to filter Teams to delete.
     * @example
     * // Delete a few Teams
     * const { count } = await prisma.team.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamDeleteManyArgs>(args?: SelectSubset<T, TeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamUpdateManyArgs>(args: SelectSubset<T, TeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams and returns the data updated in the database.
     * @param {TeamUpdateManyAndReturnArgs} args - Arguments to update many Teams.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TeamUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Team.
     * @param {TeamUpsertArgs} args - Arguments to update or create a Team.
     * @example
     * // Update or create a Team
     * const team = await prisma.team.upsert({
     *   create: {
     *     // ... data to create a Team
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Team we want to update
     *   }
     * })
     */
    upsert<T extends TeamUpsertArgs>(args: SelectSubset<T, TeamUpsertArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamCountArgs} args - Arguments to filter Teams to count.
     * @example
     * // Count the number of Teams
     * const count = await prisma.team.count({
     *   where: {
     *     // ... the filter for the Teams we want to count
     *   }
     * })
    **/
    count<T extends TeamCountArgs>(
      args?: Subset<T, TeamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeamAggregateArgs>(args: Subset<T, TeamAggregateArgs>): Prisma.PrismaPromise<GetTeamAggregateType<T>>

    /**
     * Group by Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamGroupByArgs['orderBy'] }
        : { orderBy?: TeamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Team model
   */
  readonly fields: TeamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Team.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transaction<T extends Team$transactionArgs<ExtArgs> = {}>(args?: Subset<T, Team$transactionArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    contestEntries<T extends Team$contestEntriesArgs<ExtArgs> = {}>(args?: Subset<T, Team$contestEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    picks<T extends Team$picksArgs<ExtArgs> = {}>(args?: Subset<T, Team$picksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Team model
   */
  interface TeamFieldRefs {
    readonly id: FieldRef<"Team", 'String'>
    readonly name: FieldRef<"Team", 'String'>
    readonly userId: FieldRef<"Team", 'String'>
    readonly coinGeckoIds: FieldRef<"Team", 'String[]'>
    readonly format: FieldRef<"Team", 'ContestFormat'>
    readonly createdAt: FieldRef<"Team", 'DateTime'>
    readonly updatedAt: FieldRef<"Team", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Team findUnique
   */
  export type TeamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findUniqueOrThrow
   */
  export type TeamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findFirst
   */
  export type TeamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findFirstOrThrow
   */
  export type TeamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findMany
   */
  export type TeamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Teams to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team create
   */
  export type TeamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to create a Team.
     */
    data: XOR<TeamCreateInput, TeamUncheckedCreateInput>
  }

  /**
   * Team createMany
   */
  export type TeamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Team createManyAndReturn
   */
  export type TeamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Team update
   */
  export type TeamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to update a Team.
     */
    data: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
    /**
     * Choose, which Team to update.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team updateMany
   */
  export type TeamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
  }

  /**
   * Team updateManyAndReturn
   */
  export type TeamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Team upsert
   */
  export type TeamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The filter to search for the Team to update in case it exists.
     */
    where: TeamWhereUniqueInput
    /**
     * In case the Team found by the `where` argument doesn't exist, create a new Team with this data.
     */
    create: XOR<TeamCreateInput, TeamUncheckedCreateInput>
    /**
     * In case the Team was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
  }

  /**
   * Team delete
   */
  export type TeamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter which Team to delete.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team deleteMany
   */
  export type TeamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Teams to delete
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to delete.
     */
    limit?: number
  }

  /**
   * Team.transaction
   */
  export type Team$transactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
  }

  /**
   * Team.contestEntries
   */
  export type Team$contestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    where?: ContestEntryWhereInput
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    cursor?: ContestEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContestEntryScalarFieldEnum | ContestEntryScalarFieldEnum[]
  }

  /**
   * Team.picks
   */
  export type Team$picksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    where?: TeamPickWhereInput
    orderBy?: TeamPickOrderByWithRelationInput | TeamPickOrderByWithRelationInput[]
    cursor?: TeamPickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamPickScalarFieldEnum | TeamPickScalarFieldEnum[]
  }

  /**
   * Team without action
   */
  export type TeamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
  }


  /**
   * Model TeamPick
   */

  export type AggregateTeamPick = {
    _count: TeamPickCountAggregateOutputType | null
    _min: TeamPickMinAggregateOutputType | null
    _max: TeamPickMaxAggregateOutputType | null
  }

  export type TeamPickMinAggregateOutputType = {
    id: string | null
    teamId: string | null
    coinGeckoId: string | null
    role: $Enums.TeamRole | null
    createdAt: Date | null
  }

  export type TeamPickMaxAggregateOutputType = {
    id: string | null
    teamId: string | null
    coinGeckoId: string | null
    role: $Enums.TeamRole | null
    createdAt: Date | null
  }

  export type TeamPickCountAggregateOutputType = {
    id: number
    teamId: number
    coinGeckoId: number
    role: number
    createdAt: number
    _all: number
  }


  export type TeamPickMinAggregateInputType = {
    id?: true
    teamId?: true
    coinGeckoId?: true
    role?: true
    createdAt?: true
  }

  export type TeamPickMaxAggregateInputType = {
    id?: true
    teamId?: true
    coinGeckoId?: true
    role?: true
    createdAt?: true
  }

  export type TeamPickCountAggregateInputType = {
    id?: true
    teamId?: true
    coinGeckoId?: true
    role?: true
    createdAt?: true
    _all?: true
  }

  export type TeamPickAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamPick to aggregate.
     */
    where?: TeamPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamPicks to fetch.
     */
    orderBy?: TeamPickOrderByWithRelationInput | TeamPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TeamPicks
    **/
    _count?: true | TeamPickCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamPickMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamPickMaxAggregateInputType
  }

  export type GetTeamPickAggregateType<T extends TeamPickAggregateArgs> = {
        [P in keyof T & keyof AggregateTeamPick]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeamPick[P]>
      : GetScalarType<T[P], AggregateTeamPick[P]>
  }




  export type TeamPickGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamPickWhereInput
    orderBy?: TeamPickOrderByWithAggregationInput | TeamPickOrderByWithAggregationInput[]
    by: TeamPickScalarFieldEnum[] | TeamPickScalarFieldEnum
    having?: TeamPickScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamPickCountAggregateInputType | true
    _min?: TeamPickMinAggregateInputType
    _max?: TeamPickMaxAggregateInputType
  }

  export type TeamPickGroupByOutputType = {
    id: string
    teamId: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt: Date
    _count: TeamPickCountAggregateOutputType | null
    _min: TeamPickMinAggregateOutputType | null
    _max: TeamPickMaxAggregateOutputType | null
  }

  type GetTeamPickGroupByPayload<T extends TeamPickGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamPickGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamPickGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamPickGroupByOutputType[P]>
            : GetScalarType<T[P], TeamPickGroupByOutputType[P]>
        }
      >
    >


  export type TeamPickSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    coinGeckoId?: boolean
    role?: boolean
    createdAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamPick"]>

  export type TeamPickSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    coinGeckoId?: boolean
    role?: boolean
    createdAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamPick"]>

  export type TeamPickSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    coinGeckoId?: boolean
    role?: boolean
    createdAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamPick"]>

  export type TeamPickSelectScalar = {
    id?: boolean
    teamId?: boolean
    coinGeckoId?: boolean
    role?: boolean
    createdAt?: boolean
  }

  export type TeamPickOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "teamId" | "coinGeckoId" | "role" | "createdAt", ExtArgs["result"]["teamPick"]>
  export type TeamPickInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type TeamPickIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type TeamPickIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }

  export type $TeamPickPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TeamPick"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      teamId: string
      coinGeckoId: string
      role: $Enums.TeamRole
      createdAt: Date
    }, ExtArgs["result"]["teamPick"]>
    composites: {}
  }

  type TeamPickGetPayload<S extends boolean | null | undefined | TeamPickDefaultArgs> = $Result.GetResult<Prisma.$TeamPickPayload, S>

  type TeamPickCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamPickFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamPickCountAggregateInputType | true
    }

  export interface TeamPickDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TeamPick'], meta: { name: 'TeamPick' } }
    /**
     * Find zero or one TeamPick that matches the filter.
     * @param {TeamPickFindUniqueArgs} args - Arguments to find a TeamPick
     * @example
     * // Get one TeamPick
     * const teamPick = await prisma.teamPick.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamPickFindUniqueArgs>(args: SelectSubset<T, TeamPickFindUniqueArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TeamPick that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamPickFindUniqueOrThrowArgs} args - Arguments to find a TeamPick
     * @example
     * // Get one TeamPick
     * const teamPick = await prisma.teamPick.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamPickFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamPickFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamPick that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickFindFirstArgs} args - Arguments to find a TeamPick
     * @example
     * // Get one TeamPick
     * const teamPick = await prisma.teamPick.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamPickFindFirstArgs>(args?: SelectSubset<T, TeamPickFindFirstArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamPick that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickFindFirstOrThrowArgs} args - Arguments to find a TeamPick
     * @example
     * // Get one TeamPick
     * const teamPick = await prisma.teamPick.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamPickFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamPickFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TeamPicks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeamPicks
     * const teamPicks = await prisma.teamPick.findMany()
     * 
     * // Get first 10 TeamPicks
     * const teamPicks = await prisma.teamPick.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teamPickWithIdOnly = await prisma.teamPick.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeamPickFindManyArgs>(args?: SelectSubset<T, TeamPickFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TeamPick.
     * @param {TeamPickCreateArgs} args - Arguments to create a TeamPick.
     * @example
     * // Create one TeamPick
     * const TeamPick = await prisma.teamPick.create({
     *   data: {
     *     // ... data to create a TeamPick
     *   }
     * })
     * 
     */
    create<T extends TeamPickCreateArgs>(args: SelectSubset<T, TeamPickCreateArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TeamPicks.
     * @param {TeamPickCreateManyArgs} args - Arguments to create many TeamPicks.
     * @example
     * // Create many TeamPicks
     * const teamPick = await prisma.teamPick.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamPickCreateManyArgs>(args?: SelectSubset<T, TeamPickCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TeamPicks and returns the data saved in the database.
     * @param {TeamPickCreateManyAndReturnArgs} args - Arguments to create many TeamPicks.
     * @example
     * // Create many TeamPicks
     * const teamPick = await prisma.teamPick.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TeamPicks and only return the `id`
     * const teamPickWithIdOnly = await prisma.teamPick.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamPickCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamPickCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TeamPick.
     * @param {TeamPickDeleteArgs} args - Arguments to delete one TeamPick.
     * @example
     * // Delete one TeamPick
     * const TeamPick = await prisma.teamPick.delete({
     *   where: {
     *     // ... filter to delete one TeamPick
     *   }
     * })
     * 
     */
    delete<T extends TeamPickDeleteArgs>(args: SelectSubset<T, TeamPickDeleteArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TeamPick.
     * @param {TeamPickUpdateArgs} args - Arguments to update one TeamPick.
     * @example
     * // Update one TeamPick
     * const teamPick = await prisma.teamPick.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamPickUpdateArgs>(args: SelectSubset<T, TeamPickUpdateArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TeamPicks.
     * @param {TeamPickDeleteManyArgs} args - Arguments to filter TeamPicks to delete.
     * @example
     * // Delete a few TeamPicks
     * const { count } = await prisma.teamPick.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamPickDeleteManyArgs>(args?: SelectSubset<T, TeamPickDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamPicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeamPicks
     * const teamPick = await prisma.teamPick.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamPickUpdateManyArgs>(args: SelectSubset<T, TeamPickUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamPicks and returns the data updated in the database.
     * @param {TeamPickUpdateManyAndReturnArgs} args - Arguments to update many TeamPicks.
     * @example
     * // Update many TeamPicks
     * const teamPick = await prisma.teamPick.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TeamPicks and only return the `id`
     * const teamPickWithIdOnly = await prisma.teamPick.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TeamPickUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamPickUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TeamPick.
     * @param {TeamPickUpsertArgs} args - Arguments to update or create a TeamPick.
     * @example
     * // Update or create a TeamPick
     * const teamPick = await prisma.teamPick.upsert({
     *   create: {
     *     // ... data to create a TeamPick
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeamPick we want to update
     *   }
     * })
     */
    upsert<T extends TeamPickUpsertArgs>(args: SelectSubset<T, TeamPickUpsertArgs<ExtArgs>>): Prisma__TeamPickClient<$Result.GetResult<Prisma.$TeamPickPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TeamPicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickCountArgs} args - Arguments to filter TeamPicks to count.
     * @example
     * // Count the number of TeamPicks
     * const count = await prisma.teamPick.count({
     *   where: {
     *     // ... the filter for the TeamPicks we want to count
     *   }
     * })
    **/
    count<T extends TeamPickCountArgs>(
      args?: Subset<T, TeamPickCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamPickCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TeamPick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeamPickAggregateArgs>(args: Subset<T, TeamPickAggregateArgs>): Prisma.PrismaPromise<GetTeamPickAggregateType<T>>

    /**
     * Group by TeamPick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamPickGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeamPickGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamPickGroupByArgs['orderBy'] }
        : { orderBy?: TeamPickGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeamPickGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamPickGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TeamPick model
   */
  readonly fields: TeamPickFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TeamPick.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamPickClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TeamPick model
   */
  interface TeamPickFieldRefs {
    readonly id: FieldRef<"TeamPick", 'String'>
    readonly teamId: FieldRef<"TeamPick", 'String'>
    readonly coinGeckoId: FieldRef<"TeamPick", 'String'>
    readonly role: FieldRef<"TeamPick", 'TeamRole'>
    readonly createdAt: FieldRef<"TeamPick", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TeamPick findUnique
   */
  export type TeamPickFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter, which TeamPick to fetch.
     */
    where: TeamPickWhereUniqueInput
  }

  /**
   * TeamPick findUniqueOrThrow
   */
  export type TeamPickFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter, which TeamPick to fetch.
     */
    where: TeamPickWhereUniqueInput
  }

  /**
   * TeamPick findFirst
   */
  export type TeamPickFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter, which TeamPick to fetch.
     */
    where?: TeamPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamPicks to fetch.
     */
    orderBy?: TeamPickOrderByWithRelationInput | TeamPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamPicks.
     */
    cursor?: TeamPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamPicks.
     */
    distinct?: TeamPickScalarFieldEnum | TeamPickScalarFieldEnum[]
  }

  /**
   * TeamPick findFirstOrThrow
   */
  export type TeamPickFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter, which TeamPick to fetch.
     */
    where?: TeamPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamPicks to fetch.
     */
    orderBy?: TeamPickOrderByWithRelationInput | TeamPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamPicks.
     */
    cursor?: TeamPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamPicks.
     */
    distinct?: TeamPickScalarFieldEnum | TeamPickScalarFieldEnum[]
  }

  /**
   * TeamPick findMany
   */
  export type TeamPickFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter, which TeamPicks to fetch.
     */
    where?: TeamPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamPicks to fetch.
     */
    orderBy?: TeamPickOrderByWithRelationInput | TeamPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TeamPicks.
     */
    cursor?: TeamPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamPicks.
     */
    skip?: number
    distinct?: TeamPickScalarFieldEnum | TeamPickScalarFieldEnum[]
  }

  /**
   * TeamPick create
   */
  export type TeamPickCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * The data needed to create a TeamPick.
     */
    data: XOR<TeamPickCreateInput, TeamPickUncheckedCreateInput>
  }

  /**
   * TeamPick createMany
   */
  export type TeamPickCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeamPicks.
     */
    data: TeamPickCreateManyInput | TeamPickCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TeamPick createManyAndReturn
   */
  export type TeamPickCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * The data used to create many TeamPicks.
     */
    data: TeamPickCreateManyInput | TeamPickCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamPick update
   */
  export type TeamPickUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * The data needed to update a TeamPick.
     */
    data: XOR<TeamPickUpdateInput, TeamPickUncheckedUpdateInput>
    /**
     * Choose, which TeamPick to update.
     */
    where: TeamPickWhereUniqueInput
  }

  /**
   * TeamPick updateMany
   */
  export type TeamPickUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TeamPicks.
     */
    data: XOR<TeamPickUpdateManyMutationInput, TeamPickUncheckedUpdateManyInput>
    /**
     * Filter which TeamPicks to update
     */
    where?: TeamPickWhereInput
    /**
     * Limit how many TeamPicks to update.
     */
    limit?: number
  }

  /**
   * TeamPick updateManyAndReturn
   */
  export type TeamPickUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * The data used to update TeamPicks.
     */
    data: XOR<TeamPickUpdateManyMutationInput, TeamPickUncheckedUpdateManyInput>
    /**
     * Filter which TeamPicks to update
     */
    where?: TeamPickWhereInput
    /**
     * Limit how many TeamPicks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamPick upsert
   */
  export type TeamPickUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * The filter to search for the TeamPick to update in case it exists.
     */
    where: TeamPickWhereUniqueInput
    /**
     * In case the TeamPick found by the `where` argument doesn't exist, create a new TeamPick with this data.
     */
    create: XOR<TeamPickCreateInput, TeamPickUncheckedCreateInput>
    /**
     * In case the TeamPick was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamPickUpdateInput, TeamPickUncheckedUpdateInput>
  }

  /**
   * TeamPick delete
   */
  export type TeamPickDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
    /**
     * Filter which TeamPick to delete.
     */
    where: TeamPickWhereUniqueInput
  }

  /**
   * TeamPick deleteMany
   */
  export type TeamPickDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamPicks to delete
     */
    where?: TeamPickWhereInput
    /**
     * Limit how many TeamPicks to delete.
     */
    limit?: number
  }

  /**
   * TeamPick without action
   */
  export type TeamPickDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamPick
     */
    select?: TeamPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamPick
     */
    omit?: TeamPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamPickInclude<ExtArgs> | null
  }


  /**
   * Model Contest
   */

  export type AggregateContest = {
    _count: ContestCountAggregateOutputType | null
    _avg: ContestAvgAggregateOutputType | null
    _sum: ContestSumAggregateOutputType | null
    _min: ContestMinAggregateOutputType | null
    _max: ContestMaxAggregateOutputType | null
  }

  export type ContestAvgAggregateOutputType = {
    size: number | null
    entryFee: number | null
    prizePool: number | null
  }

  export type ContestSumAggregateOutputType = {
    size: number | null
    entryFee: bigint | null
    prizePool: bigint | null
  }

  export type ContestMinAggregateOutputType = {
    id: string | null
    name: string | null
    onChainAddress: string | null
    format: $Enums.ContestFormat | null
    size: number | null
    entryFee: bigint | null
    prizePool: bigint | null
    startTime: Date | null
    endTime: Date | null
    status: $Enums.ContestStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContestMaxAggregateOutputType = {
    id: string | null
    name: string | null
    onChainAddress: string | null
    format: $Enums.ContestFormat | null
    size: number | null
    entryFee: bigint | null
    prizePool: bigint | null
    startTime: Date | null
    endTime: Date | null
    status: $Enums.ContestStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContestCountAggregateOutputType = {
    id: number
    name: number
    onChainAddress: number
    format: number
    size: number
    entryFee: number
    prizePool: number
    startTime: number
    endTime: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ContestAvgAggregateInputType = {
    size?: true
    entryFee?: true
    prizePool?: true
  }

  export type ContestSumAggregateInputType = {
    size?: true
    entryFee?: true
    prizePool?: true
  }

  export type ContestMinAggregateInputType = {
    id?: true
    name?: true
    onChainAddress?: true
    format?: true
    size?: true
    entryFee?: true
    prizePool?: true
    startTime?: true
    endTime?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContestMaxAggregateInputType = {
    id?: true
    name?: true
    onChainAddress?: true
    format?: true
    size?: true
    entryFee?: true
    prizePool?: true
    startTime?: true
    endTime?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContestCountAggregateInputType = {
    id?: true
    name?: true
    onChainAddress?: true
    format?: true
    size?: true
    entryFee?: true
    prizePool?: true
    startTime?: true
    endTime?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ContestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contest to aggregate.
     */
    where?: ContestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contests to fetch.
     */
    orderBy?: ContestOrderByWithRelationInput | ContestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contests
    **/
    _count?: true | ContestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContestAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContestSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContestMaxAggregateInputType
  }

  export type GetContestAggregateType<T extends ContestAggregateArgs> = {
        [P in keyof T & keyof AggregateContest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContest[P]>
      : GetScalarType<T[P], AggregateContest[P]>
  }




  export type ContestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestWhereInput
    orderBy?: ContestOrderByWithAggregationInput | ContestOrderByWithAggregationInput[]
    by: ContestScalarFieldEnum[] | ContestScalarFieldEnum
    having?: ContestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContestCountAggregateInputType | true
    _avg?: ContestAvgAggregateInputType
    _sum?: ContestSumAggregateInputType
    _min?: ContestMinAggregateInputType
    _max?: ContestMaxAggregateInputType
  }

  export type ContestGroupByOutputType = {
    id: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee: bigint
    prizePool: bigint
    startTime: Date
    endTime: Date
    status: $Enums.ContestStatus
    createdAt: Date
    updatedAt: Date
    _count: ContestCountAggregateOutputType | null
    _avg: ContestAvgAggregateOutputType | null
    _sum: ContestSumAggregateOutputType | null
    _min: ContestMinAggregateOutputType | null
    _max: ContestMaxAggregateOutputType | null
  }

  type GetContestGroupByPayload<T extends ContestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContestGroupByOutputType[P]>
            : GetScalarType<T[P], ContestGroupByOutputType[P]>
        }
      >
    >


  export type ContestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    onChainAddress?: boolean
    format?: boolean
    size?: boolean
    entryFee?: boolean
    prizePool?: boolean
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contestTokens?: boolean | Contest$contestTokensArgs<ExtArgs>
    contestEntries?: boolean | Contest$contestEntriesArgs<ExtArgs>
    _count?: boolean | ContestCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contest"]>

  export type ContestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    onChainAddress?: boolean
    format?: boolean
    size?: boolean
    entryFee?: boolean
    prizePool?: boolean
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["contest"]>

  export type ContestSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    onChainAddress?: boolean
    format?: boolean
    size?: boolean
    entryFee?: boolean
    prizePool?: boolean
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["contest"]>

  export type ContestSelectScalar = {
    id?: boolean
    name?: boolean
    onChainAddress?: boolean
    format?: boolean
    size?: boolean
    entryFee?: boolean
    prizePool?: boolean
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "onChainAddress" | "format" | "size" | "entryFee" | "prizePool" | "startTime" | "endTime" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["contest"]>
  export type ContestInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contestTokens?: boolean | Contest$contestTokensArgs<ExtArgs>
    contestEntries?: boolean | Contest$contestEntriesArgs<ExtArgs>
    _count?: boolean | ContestCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContestIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ContestIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ContestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contest"
    objects: {
      contestTokens: Prisma.$ContestTokenPayload<ExtArgs>[]
      contestEntries: Prisma.$ContestEntryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      onChainAddress: string
      format: $Enums.ContestFormat
      size: number
      entryFee: bigint
      prizePool: bigint
      startTime: Date
      endTime: Date
      status: $Enums.ContestStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["contest"]>
    composites: {}
  }

  type ContestGetPayload<S extends boolean | null | undefined | ContestDefaultArgs> = $Result.GetResult<Prisma.$ContestPayload, S>

  type ContestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContestCountAggregateInputType | true
    }

  export interface ContestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Contest'], meta: { name: 'Contest' } }
    /**
     * Find zero or one Contest that matches the filter.
     * @param {ContestFindUniqueArgs} args - Arguments to find a Contest
     * @example
     * // Get one Contest
     * const contest = await prisma.contest.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContestFindUniqueArgs>(args: SelectSubset<T, ContestFindUniqueArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Contest that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContestFindUniqueOrThrowArgs} args - Arguments to find a Contest
     * @example
     * // Get one Contest
     * const contest = await prisma.contest.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContestFindUniqueOrThrowArgs>(args: SelectSubset<T, ContestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contest that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestFindFirstArgs} args - Arguments to find a Contest
     * @example
     * // Get one Contest
     * const contest = await prisma.contest.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContestFindFirstArgs>(args?: SelectSubset<T, ContestFindFirstArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contest that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestFindFirstOrThrowArgs} args - Arguments to find a Contest
     * @example
     * // Get one Contest
     * const contest = await prisma.contest.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContestFindFirstOrThrowArgs>(args?: SelectSubset<T, ContestFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Contests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contests
     * const contests = await prisma.contest.findMany()
     * 
     * // Get first 10 Contests
     * const contests = await prisma.contest.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contestWithIdOnly = await prisma.contest.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContestFindManyArgs>(args?: SelectSubset<T, ContestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Contest.
     * @param {ContestCreateArgs} args - Arguments to create a Contest.
     * @example
     * // Create one Contest
     * const Contest = await prisma.contest.create({
     *   data: {
     *     // ... data to create a Contest
     *   }
     * })
     * 
     */
    create<T extends ContestCreateArgs>(args: SelectSubset<T, ContestCreateArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Contests.
     * @param {ContestCreateManyArgs} args - Arguments to create many Contests.
     * @example
     * // Create many Contests
     * const contest = await prisma.contest.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContestCreateManyArgs>(args?: SelectSubset<T, ContestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Contests and returns the data saved in the database.
     * @param {ContestCreateManyAndReturnArgs} args - Arguments to create many Contests.
     * @example
     * // Create many Contests
     * const contest = await prisma.contest.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Contests and only return the `id`
     * const contestWithIdOnly = await prisma.contest.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContestCreateManyAndReturnArgs>(args?: SelectSubset<T, ContestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Contest.
     * @param {ContestDeleteArgs} args - Arguments to delete one Contest.
     * @example
     * // Delete one Contest
     * const Contest = await prisma.contest.delete({
     *   where: {
     *     // ... filter to delete one Contest
     *   }
     * })
     * 
     */
    delete<T extends ContestDeleteArgs>(args: SelectSubset<T, ContestDeleteArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Contest.
     * @param {ContestUpdateArgs} args - Arguments to update one Contest.
     * @example
     * // Update one Contest
     * const contest = await prisma.contest.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContestUpdateArgs>(args: SelectSubset<T, ContestUpdateArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Contests.
     * @param {ContestDeleteManyArgs} args - Arguments to filter Contests to delete.
     * @example
     * // Delete a few Contests
     * const { count } = await prisma.contest.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContestDeleteManyArgs>(args?: SelectSubset<T, ContestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contests
     * const contest = await prisma.contest.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContestUpdateManyArgs>(args: SelectSubset<T, ContestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contests and returns the data updated in the database.
     * @param {ContestUpdateManyAndReturnArgs} args - Arguments to update many Contests.
     * @example
     * // Update many Contests
     * const contest = await prisma.contest.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Contests and only return the `id`
     * const contestWithIdOnly = await prisma.contest.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ContestUpdateManyAndReturnArgs>(args: SelectSubset<T, ContestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Contest.
     * @param {ContestUpsertArgs} args - Arguments to update or create a Contest.
     * @example
     * // Update or create a Contest
     * const contest = await prisma.contest.upsert({
     *   create: {
     *     // ... data to create a Contest
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Contest we want to update
     *   }
     * })
     */
    upsert<T extends ContestUpsertArgs>(args: SelectSubset<T, ContestUpsertArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Contests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestCountArgs} args - Arguments to filter Contests to count.
     * @example
     * // Count the number of Contests
     * const count = await prisma.contest.count({
     *   where: {
     *     // ... the filter for the Contests we want to count
     *   }
     * })
    **/
    count<T extends ContestCountArgs>(
      args?: Subset<T, ContestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Contest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContestAggregateArgs>(args: Subset<T, ContestAggregateArgs>): Prisma.PrismaPromise<GetContestAggregateType<T>>

    /**
     * Group by Contest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContestGroupByArgs['orderBy'] }
        : { orderBy?: ContestGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Contest model
   */
  readonly fields: ContestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Contest.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contestTokens<T extends Contest$contestTokensArgs<ExtArgs> = {}>(args?: Subset<T, Contest$contestTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contestEntries<T extends Contest$contestEntriesArgs<ExtArgs> = {}>(args?: Subset<T, Contest$contestEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Contest model
   */
  interface ContestFieldRefs {
    readonly id: FieldRef<"Contest", 'String'>
    readonly name: FieldRef<"Contest", 'String'>
    readonly onChainAddress: FieldRef<"Contest", 'String'>
    readonly format: FieldRef<"Contest", 'ContestFormat'>
    readonly size: FieldRef<"Contest", 'Int'>
    readonly entryFee: FieldRef<"Contest", 'BigInt'>
    readonly prizePool: FieldRef<"Contest", 'BigInt'>
    readonly startTime: FieldRef<"Contest", 'DateTime'>
    readonly endTime: FieldRef<"Contest", 'DateTime'>
    readonly status: FieldRef<"Contest", 'ContestStatus'>
    readonly createdAt: FieldRef<"Contest", 'DateTime'>
    readonly updatedAt: FieldRef<"Contest", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Contest findUnique
   */
  export type ContestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter, which Contest to fetch.
     */
    where: ContestWhereUniqueInput
  }

  /**
   * Contest findUniqueOrThrow
   */
  export type ContestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter, which Contest to fetch.
     */
    where: ContestWhereUniqueInput
  }

  /**
   * Contest findFirst
   */
  export type ContestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter, which Contest to fetch.
     */
    where?: ContestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contests to fetch.
     */
    orderBy?: ContestOrderByWithRelationInput | ContestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contests.
     */
    cursor?: ContestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contests.
     */
    distinct?: ContestScalarFieldEnum | ContestScalarFieldEnum[]
  }

  /**
   * Contest findFirstOrThrow
   */
  export type ContestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter, which Contest to fetch.
     */
    where?: ContestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contests to fetch.
     */
    orderBy?: ContestOrderByWithRelationInput | ContestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contests.
     */
    cursor?: ContestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contests.
     */
    distinct?: ContestScalarFieldEnum | ContestScalarFieldEnum[]
  }

  /**
   * Contest findMany
   */
  export type ContestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter, which Contests to fetch.
     */
    where?: ContestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contests to fetch.
     */
    orderBy?: ContestOrderByWithRelationInput | ContestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contests.
     */
    cursor?: ContestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contests.
     */
    skip?: number
    distinct?: ContestScalarFieldEnum | ContestScalarFieldEnum[]
  }

  /**
   * Contest create
   */
  export type ContestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * The data needed to create a Contest.
     */
    data: XOR<ContestCreateInput, ContestUncheckedCreateInput>
  }

  /**
   * Contest createMany
   */
  export type ContestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contests.
     */
    data: ContestCreateManyInput | ContestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contest createManyAndReturn
   */
  export type ContestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * The data used to create many Contests.
     */
    data: ContestCreateManyInput | ContestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contest update
   */
  export type ContestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * The data needed to update a Contest.
     */
    data: XOR<ContestUpdateInput, ContestUncheckedUpdateInput>
    /**
     * Choose, which Contest to update.
     */
    where: ContestWhereUniqueInput
  }

  /**
   * Contest updateMany
   */
  export type ContestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contests.
     */
    data: XOR<ContestUpdateManyMutationInput, ContestUncheckedUpdateManyInput>
    /**
     * Filter which Contests to update
     */
    where?: ContestWhereInput
    /**
     * Limit how many Contests to update.
     */
    limit?: number
  }

  /**
   * Contest updateManyAndReturn
   */
  export type ContestUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * The data used to update Contests.
     */
    data: XOR<ContestUpdateManyMutationInput, ContestUncheckedUpdateManyInput>
    /**
     * Filter which Contests to update
     */
    where?: ContestWhereInput
    /**
     * Limit how many Contests to update.
     */
    limit?: number
  }

  /**
   * Contest upsert
   */
  export type ContestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * The filter to search for the Contest to update in case it exists.
     */
    where: ContestWhereUniqueInput
    /**
     * In case the Contest found by the `where` argument doesn't exist, create a new Contest with this data.
     */
    create: XOR<ContestCreateInput, ContestUncheckedCreateInput>
    /**
     * In case the Contest was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContestUpdateInput, ContestUncheckedUpdateInput>
  }

  /**
   * Contest delete
   */
  export type ContestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
    /**
     * Filter which Contest to delete.
     */
    where: ContestWhereUniqueInput
  }

  /**
   * Contest deleteMany
   */
  export type ContestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contests to delete
     */
    where?: ContestWhereInput
    /**
     * Limit how many Contests to delete.
     */
    limit?: number
  }

  /**
   * Contest.contestTokens
   */
  export type Contest$contestTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    where?: ContestTokenWhereInput
    orderBy?: ContestTokenOrderByWithRelationInput | ContestTokenOrderByWithRelationInput[]
    cursor?: ContestTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContestTokenScalarFieldEnum | ContestTokenScalarFieldEnum[]
  }

  /**
   * Contest.contestEntries
   */
  export type Contest$contestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    where?: ContestEntryWhereInput
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    cursor?: ContestEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContestEntryScalarFieldEnum | ContestEntryScalarFieldEnum[]
  }

  /**
   * Contest without action
   */
  export type ContestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contest
     */
    select?: ContestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contest
     */
    omit?: ContestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestInclude<ExtArgs> | null
  }


  /**
   * Model ContestToken
   */

  export type AggregateContestToken = {
    _count: ContestTokenCountAggregateOutputType | null
    _avg: ContestTokenAvgAggregateOutputType | null
    _sum: ContestTokenSumAggregateOutputType | null
    _min: ContestTokenMinAggregateOutputType | null
    _max: ContestTokenMaxAggregateOutputType | null
  }

  export type ContestTokenAvgAggregateOutputType = {
    startPrice: Decimal | null
    endPrice: Decimal | null
    points: number | null
  }

  export type ContestTokenSumAggregateOutputType = {
    startPrice: Decimal | null
    endPrice: Decimal | null
    points: number | null
  }

  export type ContestTokenMinAggregateOutputType = {
    id: string | null
    coinGeckoId: string | null
    contestId: string | null
    startPrice: Decimal | null
    endPrice: Decimal | null
    startPriceCapturedAt: Date | null
    endPriceCapturedAt: Date | null
    points: number | null
  }

  export type ContestTokenMaxAggregateOutputType = {
    id: string | null
    coinGeckoId: string | null
    contestId: string | null
    startPrice: Decimal | null
    endPrice: Decimal | null
    startPriceCapturedAt: Date | null
    endPriceCapturedAt: Date | null
    points: number | null
  }

  export type ContestTokenCountAggregateOutputType = {
    id: number
    coinGeckoId: number
    contestId: number
    startPrice: number
    endPrice: number
    startPriceCapturedAt: number
    endPriceCapturedAt: number
    points: number
    _all: number
  }


  export type ContestTokenAvgAggregateInputType = {
    startPrice?: true
    endPrice?: true
    points?: true
  }

  export type ContestTokenSumAggregateInputType = {
    startPrice?: true
    endPrice?: true
    points?: true
  }

  export type ContestTokenMinAggregateInputType = {
    id?: true
    coinGeckoId?: true
    contestId?: true
    startPrice?: true
    endPrice?: true
    startPriceCapturedAt?: true
    endPriceCapturedAt?: true
    points?: true
  }

  export type ContestTokenMaxAggregateInputType = {
    id?: true
    coinGeckoId?: true
    contestId?: true
    startPrice?: true
    endPrice?: true
    startPriceCapturedAt?: true
    endPriceCapturedAt?: true
    points?: true
  }

  export type ContestTokenCountAggregateInputType = {
    id?: true
    coinGeckoId?: true
    contestId?: true
    startPrice?: true
    endPrice?: true
    startPriceCapturedAt?: true
    endPriceCapturedAt?: true
    points?: true
    _all?: true
  }

  export type ContestTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContestToken to aggregate.
     */
    where?: ContestTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestTokens to fetch.
     */
    orderBy?: ContestTokenOrderByWithRelationInput | ContestTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContestTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ContestTokens
    **/
    _count?: true | ContestTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContestTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContestTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContestTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContestTokenMaxAggregateInputType
  }

  export type GetContestTokenAggregateType<T extends ContestTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateContestToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContestToken[P]>
      : GetScalarType<T[P], AggregateContestToken[P]>
  }




  export type ContestTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestTokenWhereInput
    orderBy?: ContestTokenOrderByWithAggregationInput | ContestTokenOrderByWithAggregationInput[]
    by: ContestTokenScalarFieldEnum[] | ContestTokenScalarFieldEnum
    having?: ContestTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContestTokenCountAggregateInputType | true
    _avg?: ContestTokenAvgAggregateInputType
    _sum?: ContestTokenSumAggregateInputType
    _min?: ContestTokenMinAggregateInputType
    _max?: ContestTokenMaxAggregateInputType
  }

  export type ContestTokenGroupByOutputType = {
    id: string
    coinGeckoId: string
    contestId: string
    startPrice: Decimal | null
    endPrice: Decimal | null
    startPriceCapturedAt: Date | null
    endPriceCapturedAt: Date | null
    points: number
    _count: ContestTokenCountAggregateOutputType | null
    _avg: ContestTokenAvgAggregateOutputType | null
    _sum: ContestTokenSumAggregateOutputType | null
    _min: ContestTokenMinAggregateOutputType | null
    _max: ContestTokenMaxAggregateOutputType | null
  }

  type GetContestTokenGroupByPayload<T extends ContestTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContestTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContestTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContestTokenGroupByOutputType[P]>
            : GetScalarType<T[P], ContestTokenGroupByOutputType[P]>
        }
      >
    >


  export type ContestTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    contestId?: boolean
    startPrice?: boolean
    endPrice?: boolean
    startPriceCapturedAt?: boolean
    endPriceCapturedAt?: boolean
    points?: boolean
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    contestId?: boolean
    startPrice?: boolean
    endPrice?: boolean
    startPriceCapturedAt?: boolean
    endPriceCapturedAt?: boolean
    points?: boolean
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    contestId?: boolean
    startPrice?: boolean
    endPrice?: boolean
    startPriceCapturedAt?: boolean
    endPriceCapturedAt?: boolean
    points?: boolean
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectScalar = {
    id?: boolean
    coinGeckoId?: boolean
    contestId?: boolean
    startPrice?: boolean
    endPrice?: boolean
    startPriceCapturedAt?: boolean
    endPriceCapturedAt?: boolean
    points?: boolean
  }

  export type ContestTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "coinGeckoId" | "contestId" | "startPrice" | "endPrice" | "startPriceCapturedAt" | "endPriceCapturedAt" | "points", ExtArgs["result"]["contestToken"]>
  export type ContestTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }

  export type $ContestTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ContestToken"
    objects: {
      contest: Prisma.$ContestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      coinGeckoId: string
      contestId: string
      startPrice: Prisma.Decimal | null
      endPrice: Prisma.Decimal | null
      startPriceCapturedAt: Date | null
      endPriceCapturedAt: Date | null
      points: number
    }, ExtArgs["result"]["contestToken"]>
    composites: {}
  }

  type ContestTokenGetPayload<S extends boolean | null | undefined | ContestTokenDefaultArgs> = $Result.GetResult<Prisma.$ContestTokenPayload, S>

  type ContestTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContestTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContestTokenCountAggregateInputType | true
    }

  export interface ContestTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ContestToken'], meta: { name: 'ContestToken' } }
    /**
     * Find zero or one ContestToken that matches the filter.
     * @param {ContestTokenFindUniqueArgs} args - Arguments to find a ContestToken
     * @example
     * // Get one ContestToken
     * const contestToken = await prisma.contestToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContestTokenFindUniqueArgs>(args: SelectSubset<T, ContestTokenFindUniqueArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ContestToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContestTokenFindUniqueOrThrowArgs} args - Arguments to find a ContestToken
     * @example
     * // Get one ContestToken
     * const contestToken = await prisma.contestToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContestTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, ContestTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ContestToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenFindFirstArgs} args - Arguments to find a ContestToken
     * @example
     * // Get one ContestToken
     * const contestToken = await prisma.contestToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContestTokenFindFirstArgs>(args?: SelectSubset<T, ContestTokenFindFirstArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ContestToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenFindFirstOrThrowArgs} args - Arguments to find a ContestToken
     * @example
     * // Get one ContestToken
     * const contestToken = await prisma.contestToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContestTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, ContestTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ContestTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContestTokens
     * const contestTokens = await prisma.contestToken.findMany()
     * 
     * // Get first 10 ContestTokens
     * const contestTokens = await prisma.contestToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contestTokenWithIdOnly = await prisma.contestToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContestTokenFindManyArgs>(args?: SelectSubset<T, ContestTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ContestToken.
     * @param {ContestTokenCreateArgs} args - Arguments to create a ContestToken.
     * @example
     * // Create one ContestToken
     * const ContestToken = await prisma.contestToken.create({
     *   data: {
     *     // ... data to create a ContestToken
     *   }
     * })
     * 
     */
    create<T extends ContestTokenCreateArgs>(args: SelectSubset<T, ContestTokenCreateArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ContestTokens.
     * @param {ContestTokenCreateManyArgs} args - Arguments to create many ContestTokens.
     * @example
     * // Create many ContestTokens
     * const contestToken = await prisma.contestToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContestTokenCreateManyArgs>(args?: SelectSubset<T, ContestTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ContestTokens and returns the data saved in the database.
     * @param {ContestTokenCreateManyAndReturnArgs} args - Arguments to create many ContestTokens.
     * @example
     * // Create many ContestTokens
     * const contestToken = await prisma.contestToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ContestTokens and only return the `id`
     * const contestTokenWithIdOnly = await prisma.contestToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContestTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, ContestTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ContestToken.
     * @param {ContestTokenDeleteArgs} args - Arguments to delete one ContestToken.
     * @example
     * // Delete one ContestToken
     * const ContestToken = await prisma.contestToken.delete({
     *   where: {
     *     // ... filter to delete one ContestToken
     *   }
     * })
     * 
     */
    delete<T extends ContestTokenDeleteArgs>(args: SelectSubset<T, ContestTokenDeleteArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ContestToken.
     * @param {ContestTokenUpdateArgs} args - Arguments to update one ContestToken.
     * @example
     * // Update one ContestToken
     * const contestToken = await prisma.contestToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContestTokenUpdateArgs>(args: SelectSubset<T, ContestTokenUpdateArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ContestTokens.
     * @param {ContestTokenDeleteManyArgs} args - Arguments to filter ContestTokens to delete.
     * @example
     * // Delete a few ContestTokens
     * const { count } = await prisma.contestToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContestTokenDeleteManyArgs>(args?: SelectSubset<T, ContestTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ContestTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContestTokens
     * const contestToken = await prisma.contestToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContestTokenUpdateManyArgs>(args: SelectSubset<T, ContestTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ContestTokens and returns the data updated in the database.
     * @param {ContestTokenUpdateManyAndReturnArgs} args - Arguments to update many ContestTokens.
     * @example
     * // Update many ContestTokens
     * const contestToken = await prisma.contestToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ContestTokens and only return the `id`
     * const contestTokenWithIdOnly = await prisma.contestToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ContestTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, ContestTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ContestToken.
     * @param {ContestTokenUpsertArgs} args - Arguments to update or create a ContestToken.
     * @example
     * // Update or create a ContestToken
     * const contestToken = await prisma.contestToken.upsert({
     *   create: {
     *     // ... data to create a ContestToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContestToken we want to update
     *   }
     * })
     */
    upsert<T extends ContestTokenUpsertArgs>(args: SelectSubset<T, ContestTokenUpsertArgs<ExtArgs>>): Prisma__ContestTokenClient<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ContestTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenCountArgs} args - Arguments to filter ContestTokens to count.
     * @example
     * // Count the number of ContestTokens
     * const count = await prisma.contestToken.count({
     *   where: {
     *     // ... the filter for the ContestTokens we want to count
     *   }
     * })
    **/
    count<T extends ContestTokenCountArgs>(
      args?: Subset<T, ContestTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContestTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ContestToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContestTokenAggregateArgs>(args: Subset<T, ContestTokenAggregateArgs>): Prisma.PrismaPromise<GetContestTokenAggregateType<T>>

    /**
     * Group by ContestToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContestTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContestTokenGroupByArgs['orderBy'] }
        : { orderBy?: ContestTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContestTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContestTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ContestToken model
   */
  readonly fields: ContestTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ContestToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContestTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contest<T extends ContestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContestDefaultArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ContestToken model
   */
  interface ContestTokenFieldRefs {
    readonly id: FieldRef<"ContestToken", 'String'>
    readonly coinGeckoId: FieldRef<"ContestToken", 'String'>
    readonly contestId: FieldRef<"ContestToken", 'String'>
    readonly startPrice: FieldRef<"ContestToken", 'Decimal'>
    readonly endPrice: FieldRef<"ContestToken", 'Decimal'>
    readonly startPriceCapturedAt: FieldRef<"ContestToken", 'DateTime'>
    readonly endPriceCapturedAt: FieldRef<"ContestToken", 'DateTime'>
    readonly points: FieldRef<"ContestToken", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ContestToken findUnique
   */
  export type ContestTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter, which ContestToken to fetch.
     */
    where: ContestTokenWhereUniqueInput
  }

  /**
   * ContestToken findUniqueOrThrow
   */
  export type ContestTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter, which ContestToken to fetch.
     */
    where: ContestTokenWhereUniqueInput
  }

  /**
   * ContestToken findFirst
   */
  export type ContestTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter, which ContestToken to fetch.
     */
    where?: ContestTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestTokens to fetch.
     */
    orderBy?: ContestTokenOrderByWithRelationInput | ContestTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContestTokens.
     */
    cursor?: ContestTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContestTokens.
     */
    distinct?: ContestTokenScalarFieldEnum | ContestTokenScalarFieldEnum[]
  }

  /**
   * ContestToken findFirstOrThrow
   */
  export type ContestTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter, which ContestToken to fetch.
     */
    where?: ContestTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestTokens to fetch.
     */
    orderBy?: ContestTokenOrderByWithRelationInput | ContestTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContestTokens.
     */
    cursor?: ContestTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContestTokens.
     */
    distinct?: ContestTokenScalarFieldEnum | ContestTokenScalarFieldEnum[]
  }

  /**
   * ContestToken findMany
   */
  export type ContestTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter, which ContestTokens to fetch.
     */
    where?: ContestTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestTokens to fetch.
     */
    orderBy?: ContestTokenOrderByWithRelationInput | ContestTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ContestTokens.
     */
    cursor?: ContestTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestTokens.
     */
    skip?: number
    distinct?: ContestTokenScalarFieldEnum | ContestTokenScalarFieldEnum[]
  }

  /**
   * ContestToken create
   */
  export type ContestTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a ContestToken.
     */
    data: XOR<ContestTokenCreateInput, ContestTokenUncheckedCreateInput>
  }

  /**
   * ContestToken createMany
   */
  export type ContestTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContestTokens.
     */
    data: ContestTokenCreateManyInput | ContestTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ContestToken createManyAndReturn
   */
  export type ContestTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * The data used to create many ContestTokens.
     */
    data: ContestTokenCreateManyInput | ContestTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ContestToken update
   */
  export type ContestTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a ContestToken.
     */
    data: XOR<ContestTokenUpdateInput, ContestTokenUncheckedUpdateInput>
    /**
     * Choose, which ContestToken to update.
     */
    where: ContestTokenWhereUniqueInput
  }

  /**
   * ContestToken updateMany
   */
  export type ContestTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ContestTokens.
     */
    data: XOR<ContestTokenUpdateManyMutationInput, ContestTokenUncheckedUpdateManyInput>
    /**
     * Filter which ContestTokens to update
     */
    where?: ContestTokenWhereInput
    /**
     * Limit how many ContestTokens to update.
     */
    limit?: number
  }

  /**
   * ContestToken updateManyAndReturn
   */
  export type ContestTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * The data used to update ContestTokens.
     */
    data: XOR<ContestTokenUpdateManyMutationInput, ContestTokenUncheckedUpdateManyInput>
    /**
     * Filter which ContestTokens to update
     */
    where?: ContestTokenWhereInput
    /**
     * Limit how many ContestTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ContestToken upsert
   */
  export type ContestTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the ContestToken to update in case it exists.
     */
    where: ContestTokenWhereUniqueInput
    /**
     * In case the ContestToken found by the `where` argument doesn't exist, create a new ContestToken with this data.
     */
    create: XOR<ContestTokenCreateInput, ContestTokenUncheckedCreateInput>
    /**
     * In case the ContestToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContestTokenUpdateInput, ContestTokenUncheckedUpdateInput>
  }

  /**
   * ContestToken delete
   */
  export type ContestTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
    /**
     * Filter which ContestToken to delete.
     */
    where: ContestTokenWhereUniqueInput
  }

  /**
   * ContestToken deleteMany
   */
  export type ContestTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContestTokens to delete
     */
    where?: ContestTokenWhereInput
    /**
     * Limit how many ContestTokens to delete.
     */
    limit?: number
  }

  /**
   * ContestToken without action
   */
  export type ContestTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestToken
     */
    select?: ContestTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestToken
     */
    omit?: ContestTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestTokenInclude<ExtArgs> | null
  }


  /**
   * Model ContestEntry
   */

  export type AggregateContestEntry = {
    _count: ContestEntryCountAggregateOutputType | null
    _avg: ContestEntryAvgAggregateOutputType | null
    _sum: ContestEntrySumAggregateOutputType | null
    _min: ContestEntryMinAggregateOutputType | null
    _max: ContestEntryMaxAggregateOutputType | null
  }

  export type ContestEntryAvgAggregateOutputType = {
    totalPoints: number | null
  }

  export type ContestEntrySumAggregateOutputType = {
    totalPoints: number | null
  }

  export type ContestEntryMinAggregateOutputType = {
    id: string | null
    teamId: string | null
    contestId: string | null
    totalPoints: number | null
    joinedAt: Date | null
    updatedAt: Date | null
  }

  export type ContestEntryMaxAggregateOutputType = {
    id: string | null
    teamId: string | null
    contestId: string | null
    totalPoints: number | null
    joinedAt: Date | null
    updatedAt: Date | null
  }

  export type ContestEntryCountAggregateOutputType = {
    id: number
    teamId: number
    contestId: number
    totalPoints: number
    joinedAt: number
    updatedAt: number
    _all: number
  }


  export type ContestEntryAvgAggregateInputType = {
    totalPoints?: true
  }

  export type ContestEntrySumAggregateInputType = {
    totalPoints?: true
  }

  export type ContestEntryMinAggregateInputType = {
    id?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    updatedAt?: true
  }

  export type ContestEntryMaxAggregateInputType = {
    id?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    updatedAt?: true
  }

  export type ContestEntryCountAggregateInputType = {
    id?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ContestEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContestEntry to aggregate.
     */
    where?: ContestEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestEntries to fetch.
     */
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContestEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ContestEntries
    **/
    _count?: true | ContestEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContestEntryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContestEntrySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContestEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContestEntryMaxAggregateInputType
  }

  export type GetContestEntryAggregateType<T extends ContestEntryAggregateArgs> = {
        [P in keyof T & keyof AggregateContestEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContestEntry[P]>
      : GetScalarType<T[P], AggregateContestEntry[P]>
  }




  export type ContestEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestEntryWhereInput
    orderBy?: ContestEntryOrderByWithAggregationInput | ContestEntryOrderByWithAggregationInput[]
    by: ContestEntryScalarFieldEnum[] | ContestEntryScalarFieldEnum
    having?: ContestEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContestEntryCountAggregateInputType | true
    _avg?: ContestEntryAvgAggregateInputType
    _sum?: ContestEntrySumAggregateInputType
    _min?: ContestEntryMinAggregateInputType
    _max?: ContestEntryMaxAggregateInputType
  }

  export type ContestEntryGroupByOutputType = {
    id: string
    teamId: string
    contestId: string
    totalPoints: number
    joinedAt: Date
    updatedAt: Date
    _count: ContestEntryCountAggregateOutputType | null
    _avg: ContestEntryAvgAggregateOutputType | null
    _sum: ContestEntrySumAggregateOutputType | null
    _min: ContestEntryMinAggregateOutputType | null
    _max: ContestEntryMaxAggregateOutputType | null
  }

  type GetContestEntryGroupByPayload<T extends ContestEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContestEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContestEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContestEntryGroupByOutputType[P]>
            : GetScalarType<T[P], ContestEntryGroupByOutputType[P]>
        }
      >
    >


  export type ContestEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectScalar = {
    id?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
  }

  export type ContestEntryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "teamId" | "contestId" | "totalPoints" | "joinedAt" | "updatedAt", ExtArgs["result"]["contestEntry"]>
  export type ContestEntryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestEntryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestEntryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }

  export type $ContestEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ContestEntry"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs>
      contest: Prisma.$ContestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      teamId: string
      contestId: string
      totalPoints: number
      joinedAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["contestEntry"]>
    composites: {}
  }

  type ContestEntryGetPayload<S extends boolean | null | undefined | ContestEntryDefaultArgs> = $Result.GetResult<Prisma.$ContestEntryPayload, S>

  type ContestEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContestEntryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContestEntryCountAggregateInputType | true
    }

  export interface ContestEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ContestEntry'], meta: { name: 'ContestEntry' } }
    /**
     * Find zero or one ContestEntry that matches the filter.
     * @param {ContestEntryFindUniqueArgs} args - Arguments to find a ContestEntry
     * @example
     * // Get one ContestEntry
     * const contestEntry = await prisma.contestEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContestEntryFindUniqueArgs>(args: SelectSubset<T, ContestEntryFindUniqueArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ContestEntry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContestEntryFindUniqueOrThrowArgs} args - Arguments to find a ContestEntry
     * @example
     * // Get one ContestEntry
     * const contestEntry = await prisma.contestEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContestEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, ContestEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ContestEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryFindFirstArgs} args - Arguments to find a ContestEntry
     * @example
     * // Get one ContestEntry
     * const contestEntry = await prisma.contestEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContestEntryFindFirstArgs>(args?: SelectSubset<T, ContestEntryFindFirstArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ContestEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryFindFirstOrThrowArgs} args - Arguments to find a ContestEntry
     * @example
     * // Get one ContestEntry
     * const contestEntry = await prisma.contestEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContestEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, ContestEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ContestEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContestEntries
     * const contestEntries = await prisma.contestEntry.findMany()
     * 
     * // Get first 10 ContestEntries
     * const contestEntries = await prisma.contestEntry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contestEntryWithIdOnly = await prisma.contestEntry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContestEntryFindManyArgs>(args?: SelectSubset<T, ContestEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ContestEntry.
     * @param {ContestEntryCreateArgs} args - Arguments to create a ContestEntry.
     * @example
     * // Create one ContestEntry
     * const ContestEntry = await prisma.contestEntry.create({
     *   data: {
     *     // ... data to create a ContestEntry
     *   }
     * })
     * 
     */
    create<T extends ContestEntryCreateArgs>(args: SelectSubset<T, ContestEntryCreateArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ContestEntries.
     * @param {ContestEntryCreateManyArgs} args - Arguments to create many ContestEntries.
     * @example
     * // Create many ContestEntries
     * const contestEntry = await prisma.contestEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContestEntryCreateManyArgs>(args?: SelectSubset<T, ContestEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ContestEntries and returns the data saved in the database.
     * @param {ContestEntryCreateManyAndReturnArgs} args - Arguments to create many ContestEntries.
     * @example
     * // Create many ContestEntries
     * const contestEntry = await prisma.contestEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ContestEntries and only return the `id`
     * const contestEntryWithIdOnly = await prisma.contestEntry.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContestEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, ContestEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ContestEntry.
     * @param {ContestEntryDeleteArgs} args - Arguments to delete one ContestEntry.
     * @example
     * // Delete one ContestEntry
     * const ContestEntry = await prisma.contestEntry.delete({
     *   where: {
     *     // ... filter to delete one ContestEntry
     *   }
     * })
     * 
     */
    delete<T extends ContestEntryDeleteArgs>(args: SelectSubset<T, ContestEntryDeleteArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ContestEntry.
     * @param {ContestEntryUpdateArgs} args - Arguments to update one ContestEntry.
     * @example
     * // Update one ContestEntry
     * const contestEntry = await prisma.contestEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContestEntryUpdateArgs>(args: SelectSubset<T, ContestEntryUpdateArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ContestEntries.
     * @param {ContestEntryDeleteManyArgs} args - Arguments to filter ContestEntries to delete.
     * @example
     * // Delete a few ContestEntries
     * const { count } = await prisma.contestEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContestEntryDeleteManyArgs>(args?: SelectSubset<T, ContestEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ContestEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContestEntries
     * const contestEntry = await prisma.contestEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContestEntryUpdateManyArgs>(args: SelectSubset<T, ContestEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ContestEntries and returns the data updated in the database.
     * @param {ContestEntryUpdateManyAndReturnArgs} args - Arguments to update many ContestEntries.
     * @example
     * // Update many ContestEntries
     * const contestEntry = await prisma.contestEntry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ContestEntries and only return the `id`
     * const contestEntryWithIdOnly = await prisma.contestEntry.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ContestEntryUpdateManyAndReturnArgs>(args: SelectSubset<T, ContestEntryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ContestEntry.
     * @param {ContestEntryUpsertArgs} args - Arguments to update or create a ContestEntry.
     * @example
     * // Update or create a ContestEntry
     * const contestEntry = await prisma.contestEntry.upsert({
     *   create: {
     *     // ... data to create a ContestEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContestEntry we want to update
     *   }
     * })
     */
    upsert<T extends ContestEntryUpsertArgs>(args: SelectSubset<T, ContestEntryUpsertArgs<ExtArgs>>): Prisma__ContestEntryClient<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ContestEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryCountArgs} args - Arguments to filter ContestEntries to count.
     * @example
     * // Count the number of ContestEntries
     * const count = await prisma.contestEntry.count({
     *   where: {
     *     // ... the filter for the ContestEntries we want to count
     *   }
     * })
    **/
    count<T extends ContestEntryCountArgs>(
      args?: Subset<T, ContestEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContestEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ContestEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContestEntryAggregateArgs>(args: Subset<T, ContestEntryAggregateArgs>): Prisma.PrismaPromise<GetContestEntryAggregateType<T>>

    /**
     * Group by ContestEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContestEntryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContestEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContestEntryGroupByArgs['orderBy'] }
        : { orderBy?: ContestEntryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContestEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContestEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ContestEntry model
   */
  readonly fields: ContestEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ContestEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContestEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contest<T extends ContestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContestDefaultArgs<ExtArgs>>): Prisma__ContestClient<$Result.GetResult<Prisma.$ContestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ContestEntry model
   */
  interface ContestEntryFieldRefs {
    readonly id: FieldRef<"ContestEntry", 'String'>
    readonly teamId: FieldRef<"ContestEntry", 'String'>
    readonly contestId: FieldRef<"ContestEntry", 'String'>
    readonly totalPoints: FieldRef<"ContestEntry", 'Int'>
    readonly joinedAt: FieldRef<"ContestEntry", 'DateTime'>
    readonly updatedAt: FieldRef<"ContestEntry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ContestEntry findUnique
   */
  export type ContestEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter, which ContestEntry to fetch.
     */
    where: ContestEntryWhereUniqueInput
  }

  /**
   * ContestEntry findUniqueOrThrow
   */
  export type ContestEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter, which ContestEntry to fetch.
     */
    where: ContestEntryWhereUniqueInput
  }

  /**
   * ContestEntry findFirst
   */
  export type ContestEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter, which ContestEntry to fetch.
     */
    where?: ContestEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestEntries to fetch.
     */
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContestEntries.
     */
    cursor?: ContestEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContestEntries.
     */
    distinct?: ContestEntryScalarFieldEnum | ContestEntryScalarFieldEnum[]
  }

  /**
   * ContestEntry findFirstOrThrow
   */
  export type ContestEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter, which ContestEntry to fetch.
     */
    where?: ContestEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestEntries to fetch.
     */
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContestEntries.
     */
    cursor?: ContestEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContestEntries.
     */
    distinct?: ContestEntryScalarFieldEnum | ContestEntryScalarFieldEnum[]
  }

  /**
   * ContestEntry findMany
   */
  export type ContestEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter, which ContestEntries to fetch.
     */
    where?: ContestEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContestEntries to fetch.
     */
    orderBy?: ContestEntryOrderByWithRelationInput | ContestEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ContestEntries.
     */
    cursor?: ContestEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContestEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContestEntries.
     */
    skip?: number
    distinct?: ContestEntryScalarFieldEnum | ContestEntryScalarFieldEnum[]
  }

  /**
   * ContestEntry create
   */
  export type ContestEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * The data needed to create a ContestEntry.
     */
    data: XOR<ContestEntryCreateInput, ContestEntryUncheckedCreateInput>
  }

  /**
   * ContestEntry createMany
   */
  export type ContestEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContestEntries.
     */
    data: ContestEntryCreateManyInput | ContestEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ContestEntry createManyAndReturn
   */
  export type ContestEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * The data used to create many ContestEntries.
     */
    data: ContestEntryCreateManyInput | ContestEntryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ContestEntry update
   */
  export type ContestEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * The data needed to update a ContestEntry.
     */
    data: XOR<ContestEntryUpdateInput, ContestEntryUncheckedUpdateInput>
    /**
     * Choose, which ContestEntry to update.
     */
    where: ContestEntryWhereUniqueInput
  }

  /**
   * ContestEntry updateMany
   */
  export type ContestEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ContestEntries.
     */
    data: XOR<ContestEntryUpdateManyMutationInput, ContestEntryUncheckedUpdateManyInput>
    /**
     * Filter which ContestEntries to update
     */
    where?: ContestEntryWhereInput
    /**
     * Limit how many ContestEntries to update.
     */
    limit?: number
  }

  /**
   * ContestEntry updateManyAndReturn
   */
  export type ContestEntryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * The data used to update ContestEntries.
     */
    data: XOR<ContestEntryUpdateManyMutationInput, ContestEntryUncheckedUpdateManyInput>
    /**
     * Filter which ContestEntries to update
     */
    where?: ContestEntryWhereInput
    /**
     * Limit how many ContestEntries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ContestEntry upsert
   */
  export type ContestEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * The filter to search for the ContestEntry to update in case it exists.
     */
    where: ContestEntryWhereUniqueInput
    /**
     * In case the ContestEntry found by the `where` argument doesn't exist, create a new ContestEntry with this data.
     */
    create: XOR<ContestEntryCreateInput, ContestEntryUncheckedCreateInput>
    /**
     * In case the ContestEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContestEntryUpdateInput, ContestEntryUncheckedUpdateInput>
  }

  /**
   * ContestEntry delete
   */
  export type ContestEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
    /**
     * Filter which ContestEntry to delete.
     */
    where: ContestEntryWhereUniqueInput
  }

  /**
   * ContestEntry deleteMany
   */
  export type ContestEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContestEntries to delete
     */
    where?: ContestEntryWhereInput
    /**
     * Limit how many ContestEntries to delete.
     */
    limit?: number
  }

  /**
   * ContestEntry without action
   */
  export type ContestEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContestEntry
     */
    select?: ContestEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ContestEntry
     */
    omit?: ContestEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContestEntryInclude<ExtArgs> | null
  }


  /**
   * Model Transaction
   */

  export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  export type TransactionAvgAggregateOutputType = {
    lamports: number | null
  }

  export type TransactionSumAggregateOutputType = {
    lamports: bigint | null
  }

  export type TransactionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    teamId: string | null
    lamports: bigint | null
    signature: string | null
    status: $Enums.TransactionStatus | null
    confirmationTimeStamp: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    teamId: string | null
    lamports: bigint | null
    signature: string | null
    status: $Enums.TransactionStatus | null
    confirmationTimeStamp: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionCountAggregateOutputType = {
    id: number
    userId: number
    teamId: number
    lamports: number
    signature: number
    status: number
    confirmationTimeStamp: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionAvgAggregateInputType = {
    lamports?: true
  }

  export type TransactionSumAggregateInputType = {
    lamports?: true
  }

  export type TransactionMinAggregateInputType = {
    id?: true
    userId?: true
    teamId?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionMaxAggregateInputType = {
    id?: true
    userId?: true
    teamId?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionCountAggregateInputType = {
    id?: true
    userId?: true
    teamId?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction to aggregate.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transactions
    **/
    _count?: true | TransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMaxAggregateInputType
  }

  export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction[P]>
      : GetScalarType<T[P], AggregateTransaction[P]>
  }




  export type TransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithAggregationInput | TransactionOrderByWithAggregationInput[]
    by: TransactionScalarFieldEnum[] | TransactionScalarFieldEnum
    having?: TransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCountAggregateInputType | true
    _avg?: TransactionAvgAggregateInputType
    _sum?: TransactionSumAggregateInputType
    _min?: TransactionMinAggregateInputType
    _max?: TransactionMaxAggregateInputType
  }

  export type TransactionGroupByOutputType = {
    id: string
    userId: string
    teamId: string
    lamports: bigint
    signature: string
    status: $Enums.TransactionStatus
    confirmationTimeStamp: Date | null
    createdAt: Date
    updatedAt: Date
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupByOutputType[P]>
        }
      >
    >


  export type TransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    teamId?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    teamId?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    teamId?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectScalar = {
    id?: boolean
    userId?: boolean
    teamId?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "teamId" | "lamports" | "signature" | "status" | "confirmationTimeStamp" | "createdAt" | "updatedAt", ExtArgs["result"]["transaction"]>
  export type TransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }

  export type $TransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      team: Prisma.$TeamPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      teamId: string
      lamports: bigint
      signature: string
      status: $Enums.TransactionStatus
      confirmationTimeStamp: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transaction"]>
    composites: {}
  }

  type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = $Result.GetResult<Prisma.$TransactionPayload, S>

  type TransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCountAggregateInputType | true
    }

  export interface TransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction'], meta: { name: 'Transaction' } }
    /**
     * Find zero or one Transaction that matches the filter.
     * @param {TransactionFindUniqueArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionFindUniqueArgs>(args: SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionFindUniqueOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionFindFirstArgs>(args?: SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transactions
     * const transactions = await prisma.transaction.findMany()
     * 
     * // Get first 10 Transactions
     * const transactions = await prisma.transaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionWithIdOnly = await prisma.transaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionFindManyArgs>(args?: SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction.
     * @param {TransactionCreateArgs} args - Arguments to create a Transaction.
     * @example
     * // Create one Transaction
     * const Transaction = await prisma.transaction.create({
     *   data: {
     *     // ... data to create a Transaction
     *   }
     * })
     * 
     */
    create<T extends TransactionCreateArgs>(args: SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transactions.
     * @param {TransactionCreateManyArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCreateManyArgs>(args?: SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Transactions and returns the data saved in the database.
     * @param {TransactionCreateManyAndReturnArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Transaction.
     * @param {TransactionDeleteArgs} args - Arguments to delete one Transaction.
     * @example
     * // Delete one Transaction
     * const Transaction = await prisma.transaction.delete({
     *   where: {
     *     // ... filter to delete one Transaction
     *   }
     * })
     * 
     */
    delete<T extends TransactionDeleteArgs>(args: SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction.
     * @param {TransactionUpdateArgs} args - Arguments to update one Transaction.
     * @example
     * // Update one Transaction
     * const transaction = await prisma.transaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionUpdateArgs>(args: SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transactions.
     * @param {TransactionDeleteManyArgs} args - Arguments to filter Transactions to delete.
     * @example
     * // Delete a few Transactions
     * const { count } = await prisma.transaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionDeleteManyArgs>(args?: SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionUpdateManyArgs>(args: SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions and returns the data updated in the database.
     * @param {TransactionUpdateManyAndReturnArgs} args - Arguments to update many Transactions.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Transaction.
     * @param {TransactionUpsertArgs} args - Arguments to update or create a Transaction.
     * @example
     * // Update or create a Transaction
     * const transaction = await prisma.transaction.upsert({
     *   create: {
     *     // ... data to create a Transaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction we want to update
     *   }
     * })
     */
    upsert<T extends TransactionUpsertArgs>(args: SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCountArgs} args - Arguments to filter Transactions to count.
     * @example
     * // Count the number of Transactions
     * const count = await prisma.transaction.count({
     *   where: {
     *     // ... the filter for the Transactions we want to count
     *   }
     * })
    **/
    count<T extends TransactionCountArgs>(
      args?: Subset<T, TransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionAggregateArgs>(args: Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>

    /**
     * Group by Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction model
   */
  readonly fields: TransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction model
   */
  interface TransactionFieldRefs {
    readonly id: FieldRef<"Transaction", 'String'>
    readonly userId: FieldRef<"Transaction", 'String'>
    readonly teamId: FieldRef<"Transaction", 'String'>
    readonly lamports: FieldRef<"Transaction", 'BigInt'>
    readonly signature: FieldRef<"Transaction", 'String'>
    readonly status: FieldRef<"Transaction", 'TransactionStatus'>
    readonly confirmationTimeStamp: FieldRef<"Transaction", 'DateTime'>
    readonly createdAt: FieldRef<"Transaction", 'DateTime'>
    readonly updatedAt: FieldRef<"Transaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Transaction findUnique
   */
  export type TransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findUniqueOrThrow
   */
  export type TransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findFirst
   */
  export type TransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findFirstOrThrow
   */
  export type TransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findMany
   */
  export type TransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transactions to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction create
   */
  export type TransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction.
     */
    data: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
  }

  /**
   * Transaction createMany
   */
  export type TransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction createManyAndReturn
   */
  export type TransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction update
   */
  export type TransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction.
     */
    data: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
    /**
     * Choose, which Transaction to update.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction updateMany
   */
  export type TransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction updateManyAndReturn
   */
  export type TransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction upsert
   */
  export type TransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction to update in case it exists.
     */
    where: TransactionWhereUniqueInput
    /**
     * In case the Transaction found by the `where` argument doesn't exist, create a new Transaction with this data.
     */
    create: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
    /**
     * In case the Transaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
  }

  /**
   * Transaction delete
   */
  export type TransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter which Transaction to delete.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction deleteMany
   */
  export type TransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transactions to delete
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to delete.
     */
    limit?: number
  }

  /**
   * Transaction without action
   */
  export type TransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
  }


  /**
   * Model Run
   */

  export type AggregateRun = {
    _count: RunCountAggregateOutputType | null
    _avg: RunAvgAggregateOutputType | null
    _sum: RunSumAggregateOutputType | null
    _min: RunMinAggregateOutputType | null
    _max: RunMaxAggregateOutputType | null
  }

  export type RunAvgAggregateOutputType = {
    entryFeeUsd: Decimal | null
    tickSeconds: number | null
    maxPlayers: number | null
    heatBudget: number | null
  }

  export type RunSumAggregateOutputType = {
    entryFeeUsd: Decimal | null
    tickSeconds: number | null
    maxPlayers: number | null
    heatBudget: number | null
  }

  export type RunMinAggregateOutputType = {
    id: string | null
    format: $Enums.RunFormat | null
    entryFeeUsd: Decimal | null
    theme: $Enums.RunTheme | null
    name: string | null
    slotKey: string | null
    draftOpensAt: Date | null
    startsAt: Date | null
    endsAt: Date | null
    tickSeconds: number | null
    maxPlayers: number | null
    heatBudget: number | null
    dataSource: string | null
    createdById: string | null
    botsFilledAt: Date | null
    settledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunMaxAggregateOutputType = {
    id: string | null
    format: $Enums.RunFormat | null
    entryFeeUsd: Decimal | null
    theme: $Enums.RunTheme | null
    name: string | null
    slotKey: string | null
    draftOpensAt: Date | null
    startsAt: Date | null
    endsAt: Date | null
    tickSeconds: number | null
    maxPlayers: number | null
    heatBudget: number | null
    dataSource: string | null
    createdById: string | null
    botsFilledAt: Date | null
    settledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunCountAggregateOutputType = {
    id: number
    format: number
    entryFeeUsd: number
    theme: number
    name: number
    slotKey: number
    draftOpensAt: number
    startsAt: number
    endsAt: number
    tickSeconds: number
    maxPlayers: number
    heatBudget: number
    dataSource: number
    createdById: number
    botsFilledAt: number
    settledAt: number
    finalState: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RunAvgAggregateInputType = {
    entryFeeUsd?: true
    tickSeconds?: true
    maxPlayers?: true
    heatBudget?: true
  }

  export type RunSumAggregateInputType = {
    entryFeeUsd?: true
    tickSeconds?: true
    maxPlayers?: true
    heatBudget?: true
  }

  export type RunMinAggregateInputType = {
    id?: true
    format?: true
    entryFeeUsd?: true
    theme?: true
    name?: true
    slotKey?: true
    draftOpensAt?: true
    startsAt?: true
    endsAt?: true
    tickSeconds?: true
    maxPlayers?: true
    heatBudget?: true
    dataSource?: true
    createdById?: true
    botsFilledAt?: true
    settledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunMaxAggregateInputType = {
    id?: true
    format?: true
    entryFeeUsd?: true
    theme?: true
    name?: true
    slotKey?: true
    draftOpensAt?: true
    startsAt?: true
    endsAt?: true
    tickSeconds?: true
    maxPlayers?: true
    heatBudget?: true
    dataSource?: true
    createdById?: true
    botsFilledAt?: true
    settledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunCountAggregateInputType = {
    id?: true
    format?: true
    entryFeeUsd?: true
    theme?: true
    name?: true
    slotKey?: true
    draftOpensAt?: true
    startsAt?: true
    endsAt?: true
    tickSeconds?: true
    maxPlayers?: true
    heatBudget?: true
    dataSource?: true
    createdById?: true
    botsFilledAt?: true
    settledAt?: true
    finalState?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Run to aggregate.
     */
    where?: RunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Runs to fetch.
     */
    orderBy?: RunOrderByWithRelationInput | RunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Runs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Runs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Runs
    **/
    _count?: true | RunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RunMaxAggregateInputType
  }

  export type GetRunAggregateType<T extends RunAggregateArgs> = {
        [P in keyof T & keyof AggregateRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRun[P]>
      : GetScalarType<T[P], AggregateRun[P]>
  }




  export type RunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunWhereInput
    orderBy?: RunOrderByWithAggregationInput | RunOrderByWithAggregationInput[]
    by: RunScalarFieldEnum[] | RunScalarFieldEnum
    having?: RunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RunCountAggregateInputType | true
    _avg?: RunAvgAggregateInputType
    _sum?: RunSumAggregateInputType
    _min?: RunMinAggregateInputType
    _max?: RunMaxAggregateInputType
  }

  export type RunGroupByOutputType = {
    id: string
    format: $Enums.RunFormat
    entryFeeUsd: Decimal
    theme: $Enums.RunTheme
    name: string
    slotKey: string | null
    draftOpensAt: Date
    startsAt: Date
    endsAt: Date
    tickSeconds: number
    maxPlayers: number
    heatBudget: number
    dataSource: string
    createdById: string | null
    botsFilledAt: Date | null
    settledAt: Date | null
    finalState: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: RunCountAggregateOutputType | null
    _avg: RunAvgAggregateOutputType | null
    _sum: RunSumAggregateOutputType | null
    _min: RunMinAggregateOutputType | null
    _max: RunMaxAggregateOutputType | null
  }

  type GetRunGroupByPayload<T extends RunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RunGroupByOutputType[P]>
            : GetScalarType<T[P], RunGroupByOutputType[P]>
        }
      >
    >


  export type RunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    format?: boolean
    entryFeeUsd?: boolean
    theme?: boolean
    name?: boolean
    slotKey?: boolean
    draftOpensAt?: boolean
    startsAt?: boolean
    endsAt?: boolean
    tickSeconds?: boolean
    maxPlayers?: boolean
    heatBudget?: boolean
    dataSource?: boolean
    createdById?: boolean
    botsFilledAt?: boolean
    settledAt?: boolean
    finalState?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
    payments?: boolean | Run$paymentsArgs<ExtArgs>
    tokens?: boolean | Run$tokensArgs<ExtArgs>
    entries?: boolean | Run$entriesArgs<ExtArgs>
    _count?: boolean | RunCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["run"]>

  export type RunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    format?: boolean
    entryFeeUsd?: boolean
    theme?: boolean
    name?: boolean
    slotKey?: boolean
    draftOpensAt?: boolean
    startsAt?: boolean
    endsAt?: boolean
    tickSeconds?: boolean
    maxPlayers?: boolean
    heatBudget?: boolean
    dataSource?: boolean
    createdById?: boolean
    botsFilledAt?: boolean
    settledAt?: boolean
    finalState?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
  }, ExtArgs["result"]["run"]>

  export type RunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    format?: boolean
    entryFeeUsd?: boolean
    theme?: boolean
    name?: boolean
    slotKey?: boolean
    draftOpensAt?: boolean
    startsAt?: boolean
    endsAt?: boolean
    tickSeconds?: boolean
    maxPlayers?: boolean
    heatBudget?: boolean
    dataSource?: boolean
    createdById?: boolean
    botsFilledAt?: boolean
    settledAt?: boolean
    finalState?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
  }, ExtArgs["result"]["run"]>

  export type RunSelectScalar = {
    id?: boolean
    format?: boolean
    entryFeeUsd?: boolean
    theme?: boolean
    name?: boolean
    slotKey?: boolean
    draftOpensAt?: boolean
    startsAt?: boolean
    endsAt?: boolean
    tickSeconds?: boolean
    maxPlayers?: boolean
    heatBudget?: boolean
    dataSource?: boolean
    createdById?: boolean
    botsFilledAt?: boolean
    settledAt?: boolean
    finalState?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "format" | "entryFeeUsd" | "theme" | "name" | "slotKey" | "draftOpensAt" | "startsAt" | "endsAt" | "tickSeconds" | "maxPlayers" | "heatBudget" | "dataSource" | "createdById" | "botsFilledAt" | "settledAt" | "finalState" | "createdAt" | "updatedAt", ExtArgs["result"]["run"]>
  export type RunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
    payments?: boolean | Run$paymentsArgs<ExtArgs>
    tokens?: boolean | Run$tokensArgs<ExtArgs>
    entries?: boolean | Run$entriesArgs<ExtArgs>
    _count?: boolean | RunCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
  }
  export type RunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | Run$createdByArgs<ExtArgs>
  }

  export type $RunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Run"
    objects: {
      createdBy: Prisma.$UserPayload<ExtArgs> | null
      payments: Prisma.$RunPaymentPayload<ExtArgs>[]
      tokens: Prisma.$RunTokenPayload<ExtArgs>[]
      entries: Prisma.$RunEntryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      format: $Enums.RunFormat
      entryFeeUsd: Prisma.Decimal
      /**
       * Which kind of board this Run has.
       */
      theme: $Enums.RunTheme
      name: string
      /**
       * Identifies a scheduled Run (e.g. "LOBBY:2026-12-13T21:30"), so a slot is only created once.
       */
      slotKey: string | null
      draftOpensAt: Date
      startsAt: Date
      endsAt: Date
      tickSeconds: number
      maxPlayers: number
      heatBudget: number
      /**
       * "coingecko", or "simulated" for local development without an API key.
       */
      dataSource: string
      createdById: string | null
      /**
       * Set once house bots have topped the room up at the bell.
       */
      botsFilledAt: Date | null
      settledAt: Date | null
      /**
       * The full scored timeline, saved at settlement so an ended Run needs no market data.
       */
      finalState: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["run"]>
    composites: {}
  }

  type RunGetPayload<S extends boolean | null | undefined | RunDefaultArgs> = $Result.GetResult<Prisma.$RunPayload, S>

  type RunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RunCountAggregateInputType | true
    }

  export interface RunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Run'], meta: { name: 'Run' } }
    /**
     * Find zero or one Run that matches the filter.
     * @param {RunFindUniqueArgs} args - Arguments to find a Run
     * @example
     * // Get one Run
     * const run = await prisma.run.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RunFindUniqueArgs>(args: SelectSubset<T, RunFindUniqueArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Run that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RunFindUniqueOrThrowArgs} args - Arguments to find a Run
     * @example
     * // Get one Run
     * const run = await prisma.run.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RunFindUniqueOrThrowArgs>(args: SelectSubset<T, RunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Run that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunFindFirstArgs} args - Arguments to find a Run
     * @example
     * // Get one Run
     * const run = await prisma.run.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RunFindFirstArgs>(args?: SelectSubset<T, RunFindFirstArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Run that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunFindFirstOrThrowArgs} args - Arguments to find a Run
     * @example
     * // Get one Run
     * const run = await prisma.run.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RunFindFirstOrThrowArgs>(args?: SelectSubset<T, RunFindFirstOrThrowArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Runs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Runs
     * const runs = await prisma.run.findMany()
     * 
     * // Get first 10 Runs
     * const runs = await prisma.run.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const runWithIdOnly = await prisma.run.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RunFindManyArgs>(args?: SelectSubset<T, RunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Run.
     * @param {RunCreateArgs} args - Arguments to create a Run.
     * @example
     * // Create one Run
     * const Run = await prisma.run.create({
     *   data: {
     *     // ... data to create a Run
     *   }
     * })
     * 
     */
    create<T extends RunCreateArgs>(args: SelectSubset<T, RunCreateArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Runs.
     * @param {RunCreateManyArgs} args - Arguments to create many Runs.
     * @example
     * // Create many Runs
     * const run = await prisma.run.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RunCreateManyArgs>(args?: SelectSubset<T, RunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Runs and returns the data saved in the database.
     * @param {RunCreateManyAndReturnArgs} args - Arguments to create many Runs.
     * @example
     * // Create many Runs
     * const run = await prisma.run.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Runs and only return the `id`
     * const runWithIdOnly = await prisma.run.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RunCreateManyAndReturnArgs>(args?: SelectSubset<T, RunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Run.
     * @param {RunDeleteArgs} args - Arguments to delete one Run.
     * @example
     * // Delete one Run
     * const Run = await prisma.run.delete({
     *   where: {
     *     // ... filter to delete one Run
     *   }
     * })
     * 
     */
    delete<T extends RunDeleteArgs>(args: SelectSubset<T, RunDeleteArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Run.
     * @param {RunUpdateArgs} args - Arguments to update one Run.
     * @example
     * // Update one Run
     * const run = await prisma.run.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RunUpdateArgs>(args: SelectSubset<T, RunUpdateArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Runs.
     * @param {RunDeleteManyArgs} args - Arguments to filter Runs to delete.
     * @example
     * // Delete a few Runs
     * const { count } = await prisma.run.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RunDeleteManyArgs>(args?: SelectSubset<T, RunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Runs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Runs
     * const run = await prisma.run.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RunUpdateManyArgs>(args: SelectSubset<T, RunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Runs and returns the data updated in the database.
     * @param {RunUpdateManyAndReturnArgs} args - Arguments to update many Runs.
     * @example
     * // Update many Runs
     * const run = await prisma.run.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Runs and only return the `id`
     * const runWithIdOnly = await prisma.run.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RunUpdateManyAndReturnArgs>(args: SelectSubset<T, RunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Run.
     * @param {RunUpsertArgs} args - Arguments to update or create a Run.
     * @example
     * // Update or create a Run
     * const run = await prisma.run.upsert({
     *   create: {
     *     // ... data to create a Run
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Run we want to update
     *   }
     * })
     */
    upsert<T extends RunUpsertArgs>(args: SelectSubset<T, RunUpsertArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Runs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunCountArgs} args - Arguments to filter Runs to count.
     * @example
     * // Count the number of Runs
     * const count = await prisma.run.count({
     *   where: {
     *     // ... the filter for the Runs we want to count
     *   }
     * })
    **/
    count<T extends RunCountArgs>(
      args?: Subset<T, RunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Run.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RunAggregateArgs>(args: Subset<T, RunAggregateArgs>): Prisma.PrismaPromise<GetRunAggregateType<T>>

    /**
     * Group by Run.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RunGroupByArgs['orderBy'] }
        : { orderBy?: RunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Run model
   */
  readonly fields: RunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Run.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdBy<T extends Run$createdByArgs<ExtArgs> = {}>(args?: Subset<T, Run$createdByArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    payments<T extends Run$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Run$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tokens<T extends Run$tokensArgs<ExtArgs> = {}>(args?: Subset<T, Run$tokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    entries<T extends Run$entriesArgs<ExtArgs> = {}>(args?: Subset<T, Run$entriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Run model
   */
  interface RunFieldRefs {
    readonly id: FieldRef<"Run", 'String'>
    readonly format: FieldRef<"Run", 'RunFormat'>
    readonly entryFeeUsd: FieldRef<"Run", 'Decimal'>
    readonly theme: FieldRef<"Run", 'RunTheme'>
    readonly name: FieldRef<"Run", 'String'>
    readonly slotKey: FieldRef<"Run", 'String'>
    readonly draftOpensAt: FieldRef<"Run", 'DateTime'>
    readonly startsAt: FieldRef<"Run", 'DateTime'>
    readonly endsAt: FieldRef<"Run", 'DateTime'>
    readonly tickSeconds: FieldRef<"Run", 'Int'>
    readonly maxPlayers: FieldRef<"Run", 'Int'>
    readonly heatBudget: FieldRef<"Run", 'Int'>
    readonly dataSource: FieldRef<"Run", 'String'>
    readonly createdById: FieldRef<"Run", 'String'>
    readonly botsFilledAt: FieldRef<"Run", 'DateTime'>
    readonly settledAt: FieldRef<"Run", 'DateTime'>
    readonly finalState: FieldRef<"Run", 'Json'>
    readonly createdAt: FieldRef<"Run", 'DateTime'>
    readonly updatedAt: FieldRef<"Run", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Run findUnique
   */
  export type RunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter, which Run to fetch.
     */
    where: RunWhereUniqueInput
  }

  /**
   * Run findUniqueOrThrow
   */
  export type RunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter, which Run to fetch.
     */
    where: RunWhereUniqueInput
  }

  /**
   * Run findFirst
   */
  export type RunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter, which Run to fetch.
     */
    where?: RunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Runs to fetch.
     */
    orderBy?: RunOrderByWithRelationInput | RunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Runs.
     */
    cursor?: RunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Runs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Runs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Runs.
     */
    distinct?: RunScalarFieldEnum | RunScalarFieldEnum[]
  }

  /**
   * Run findFirstOrThrow
   */
  export type RunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter, which Run to fetch.
     */
    where?: RunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Runs to fetch.
     */
    orderBy?: RunOrderByWithRelationInput | RunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Runs.
     */
    cursor?: RunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Runs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Runs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Runs.
     */
    distinct?: RunScalarFieldEnum | RunScalarFieldEnum[]
  }

  /**
   * Run findMany
   */
  export type RunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter, which Runs to fetch.
     */
    where?: RunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Runs to fetch.
     */
    orderBy?: RunOrderByWithRelationInput | RunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Runs.
     */
    cursor?: RunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Runs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Runs.
     */
    skip?: number
    distinct?: RunScalarFieldEnum | RunScalarFieldEnum[]
  }

  /**
   * Run create
   */
  export type RunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * The data needed to create a Run.
     */
    data: XOR<RunCreateInput, RunUncheckedCreateInput>
  }

  /**
   * Run createMany
   */
  export type RunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Runs.
     */
    data: RunCreateManyInput | RunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Run createManyAndReturn
   */
  export type RunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * The data used to create many Runs.
     */
    data: RunCreateManyInput | RunCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Run update
   */
  export type RunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * The data needed to update a Run.
     */
    data: XOR<RunUpdateInput, RunUncheckedUpdateInput>
    /**
     * Choose, which Run to update.
     */
    where: RunWhereUniqueInput
  }

  /**
   * Run updateMany
   */
  export type RunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Runs.
     */
    data: XOR<RunUpdateManyMutationInput, RunUncheckedUpdateManyInput>
    /**
     * Filter which Runs to update
     */
    where?: RunWhereInput
    /**
     * Limit how many Runs to update.
     */
    limit?: number
  }

  /**
   * Run updateManyAndReturn
   */
  export type RunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * The data used to update Runs.
     */
    data: XOR<RunUpdateManyMutationInput, RunUncheckedUpdateManyInput>
    /**
     * Filter which Runs to update
     */
    where?: RunWhereInput
    /**
     * Limit how many Runs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Run upsert
   */
  export type RunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * The filter to search for the Run to update in case it exists.
     */
    where: RunWhereUniqueInput
    /**
     * In case the Run found by the `where` argument doesn't exist, create a new Run with this data.
     */
    create: XOR<RunCreateInput, RunUncheckedCreateInput>
    /**
     * In case the Run was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RunUpdateInput, RunUncheckedUpdateInput>
  }

  /**
   * Run delete
   */
  export type RunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
    /**
     * Filter which Run to delete.
     */
    where: RunWhereUniqueInput
  }

  /**
   * Run deleteMany
   */
  export type RunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Runs to delete
     */
    where?: RunWhereInput
    /**
     * Limit how many Runs to delete.
     */
    limit?: number
  }

  /**
   * Run.createdBy
   */
  export type Run$createdByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Run.payments
   */
  export type Run$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    where?: RunPaymentWhereInput
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    cursor?: RunPaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunPaymentScalarFieldEnum | RunPaymentScalarFieldEnum[]
  }

  /**
   * Run.tokens
   */
  export type Run$tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    where?: RunTokenWhereInput
    orderBy?: RunTokenOrderByWithRelationInput | RunTokenOrderByWithRelationInput[]
    cursor?: RunTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunTokenScalarFieldEnum | RunTokenScalarFieldEnum[]
  }

  /**
   * Run.entries
   */
  export type Run$entriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    where?: RunEntryWhereInput
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    cursor?: RunEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunEntryScalarFieldEnum | RunEntryScalarFieldEnum[]
  }

  /**
   * Run without action
   */
  export type RunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Run
     */
    select?: RunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Run
     */
    omit?: RunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunInclude<ExtArgs> | null
  }


  /**
   * Model RunToken
   */

  export type AggregateRunToken = {
    _count: RunTokenCountAggregateOutputType | null
    _avg: RunTokenAvgAggregateOutputType | null
    _sum: RunTokenSumAggregateOutputType | null
    _min: RunTokenMinAggregateOutputType | null
    _max: RunTokenMaxAggregateOutputType | null
  }

  export type RunTokenAvgAggregateOutputType = {
    heat: number | null
    priceUsd: number | null
    liquidityUsd: number | null
    fdvUsd: number | null
    volume24hUsd: number | null
    change1hPct: number | null
    change24hPct: number | null
    uniqueTraders1h: number | null
  }

  export type RunTokenSumAggregateOutputType = {
    heat: number | null
    priceUsd: number | null
    liquidityUsd: number | null
    fdvUsd: number | null
    volume24hUsd: number | null
    change1hPct: number | null
    change24hPct: number | null
    uniqueTraders1h: number | null
  }

  export type RunTokenMinAggregateOutputType = {
    id: string | null
    runId: string | null
    tokenAddress: string | null
    poolAddress: string | null
    symbol: string | null
    name: string | null
    imageUrl: string | null
    coinGeckoId: string | null
    dex: string | null
    source: $Enums.RunTokenSource | null
    heat: number | null
    priceUsd: number | null
    liquidityUsd: number | null
    fdvUsd: number | null
    volume24hUsd: number | null
    change1hPct: number | null
    change24hPct: number | null
    uniqueTraders1h: number | null
    poolCreatedAt: Date | null
  }

  export type RunTokenMaxAggregateOutputType = {
    id: string | null
    runId: string | null
    tokenAddress: string | null
    poolAddress: string | null
    symbol: string | null
    name: string | null
    imageUrl: string | null
    coinGeckoId: string | null
    dex: string | null
    source: $Enums.RunTokenSource | null
    heat: number | null
    priceUsd: number | null
    liquidityUsd: number | null
    fdvUsd: number | null
    volume24hUsd: number | null
    change1hPct: number | null
    change24hPct: number | null
    uniqueTraders1h: number | null
    poolCreatedAt: Date | null
  }

  export type RunTokenCountAggregateOutputType = {
    id: number
    runId: number
    tokenAddress: number
    poolAddress: number
    symbol: number
    name: number
    imageUrl: number
    coinGeckoId: number
    dex: number
    source: number
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd: number
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: number
    _all: number
  }


  export type RunTokenAvgAggregateInputType = {
    heat?: true
    priceUsd?: true
    liquidityUsd?: true
    fdvUsd?: true
    volume24hUsd?: true
    change1hPct?: true
    change24hPct?: true
    uniqueTraders1h?: true
  }

  export type RunTokenSumAggregateInputType = {
    heat?: true
    priceUsd?: true
    liquidityUsd?: true
    fdvUsd?: true
    volume24hUsd?: true
    change1hPct?: true
    change24hPct?: true
    uniqueTraders1h?: true
  }

  export type RunTokenMinAggregateInputType = {
    id?: true
    runId?: true
    tokenAddress?: true
    poolAddress?: true
    symbol?: true
    name?: true
    imageUrl?: true
    coinGeckoId?: true
    dex?: true
    source?: true
    heat?: true
    priceUsd?: true
    liquidityUsd?: true
    fdvUsd?: true
    volume24hUsd?: true
    change1hPct?: true
    change24hPct?: true
    uniqueTraders1h?: true
    poolCreatedAt?: true
  }

  export type RunTokenMaxAggregateInputType = {
    id?: true
    runId?: true
    tokenAddress?: true
    poolAddress?: true
    symbol?: true
    name?: true
    imageUrl?: true
    coinGeckoId?: true
    dex?: true
    source?: true
    heat?: true
    priceUsd?: true
    liquidityUsd?: true
    fdvUsd?: true
    volume24hUsd?: true
    change1hPct?: true
    change24hPct?: true
    uniqueTraders1h?: true
    poolCreatedAt?: true
  }

  export type RunTokenCountAggregateInputType = {
    id?: true
    runId?: true
    tokenAddress?: true
    poolAddress?: true
    symbol?: true
    name?: true
    imageUrl?: true
    coinGeckoId?: true
    dex?: true
    source?: true
    heat?: true
    priceUsd?: true
    liquidityUsd?: true
    fdvUsd?: true
    volume24hUsd?: true
    change1hPct?: true
    change24hPct?: true
    uniqueTraders1h?: true
    poolCreatedAt?: true
    _all?: true
  }

  export type RunTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunToken to aggregate.
     */
    where?: RunTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunTokens to fetch.
     */
    orderBy?: RunTokenOrderByWithRelationInput | RunTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RunTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RunTokens
    **/
    _count?: true | RunTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RunTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RunTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RunTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RunTokenMaxAggregateInputType
  }

  export type GetRunTokenAggregateType<T extends RunTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateRunToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRunToken[P]>
      : GetScalarType<T[P], AggregateRunToken[P]>
  }




  export type RunTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunTokenWhereInput
    orderBy?: RunTokenOrderByWithAggregationInput | RunTokenOrderByWithAggregationInput[]
    by: RunTokenScalarFieldEnum[] | RunTokenScalarFieldEnum
    having?: RunTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RunTokenCountAggregateInputType | true
    _avg?: RunTokenAvgAggregateInputType
    _sum?: RunTokenSumAggregateInputType
    _min?: RunTokenMinAggregateInputType
    _max?: RunTokenMaxAggregateInputType
  }

  export type RunTokenGroupByOutputType = {
    id: string
    runId: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl: string | null
    coinGeckoId: string | null
    dex: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date
    _count: RunTokenCountAggregateOutputType | null
    _avg: RunTokenAvgAggregateOutputType | null
    _sum: RunTokenSumAggregateOutputType | null
    _min: RunTokenMinAggregateOutputType | null
    _max: RunTokenMaxAggregateOutputType | null
  }

  type GetRunTokenGroupByPayload<T extends RunTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RunTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RunTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RunTokenGroupByOutputType[P]>
            : GetScalarType<T[P], RunTokenGroupByOutputType[P]>
        }
      >
    >


  export type RunTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    tokenAddress?: boolean
    poolAddress?: boolean
    symbol?: boolean
    name?: boolean
    imageUrl?: boolean
    coinGeckoId?: boolean
    dex?: boolean
    source?: boolean
    heat?: boolean
    priceUsd?: boolean
    liquidityUsd?: boolean
    fdvUsd?: boolean
    volume24hUsd?: boolean
    change1hPct?: boolean
    change24hPct?: boolean
    uniqueTraders1h?: boolean
    poolCreatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
    picks?: boolean | RunToken$picksArgs<ExtArgs>
    _count?: boolean | RunTokenCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runToken"]>

  export type RunTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    tokenAddress?: boolean
    poolAddress?: boolean
    symbol?: boolean
    name?: boolean
    imageUrl?: boolean
    coinGeckoId?: boolean
    dex?: boolean
    source?: boolean
    heat?: boolean
    priceUsd?: boolean
    liquidityUsd?: boolean
    fdvUsd?: boolean
    volume24hUsd?: boolean
    change1hPct?: boolean
    change24hPct?: boolean
    uniqueTraders1h?: boolean
    poolCreatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runToken"]>

  export type RunTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    tokenAddress?: boolean
    poolAddress?: boolean
    symbol?: boolean
    name?: boolean
    imageUrl?: boolean
    coinGeckoId?: boolean
    dex?: boolean
    source?: boolean
    heat?: boolean
    priceUsd?: boolean
    liquidityUsd?: boolean
    fdvUsd?: boolean
    volume24hUsd?: boolean
    change1hPct?: boolean
    change24hPct?: boolean
    uniqueTraders1h?: boolean
    poolCreatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runToken"]>

  export type RunTokenSelectScalar = {
    id?: boolean
    runId?: boolean
    tokenAddress?: boolean
    poolAddress?: boolean
    symbol?: boolean
    name?: boolean
    imageUrl?: boolean
    coinGeckoId?: boolean
    dex?: boolean
    source?: boolean
    heat?: boolean
    priceUsd?: boolean
    liquidityUsd?: boolean
    fdvUsd?: boolean
    volume24hUsd?: boolean
    change1hPct?: boolean
    change24hPct?: boolean
    uniqueTraders1h?: boolean
    poolCreatedAt?: boolean
  }

  export type RunTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "runId" | "tokenAddress" | "poolAddress" | "symbol" | "name" | "imageUrl" | "coinGeckoId" | "dex" | "source" | "heat" | "priceUsd" | "liquidityUsd" | "fdvUsd" | "volume24hUsd" | "change1hPct" | "change24hPct" | "uniqueTraders1h" | "poolCreatedAt", ExtArgs["result"]["runToken"]>
  export type RunTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
    picks?: boolean | RunToken$picksArgs<ExtArgs>
    _count?: boolean | RunTokenCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RunTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
  }
  export type RunTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
  }

  export type $RunTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RunToken"
    objects: {
      run: Prisma.$RunPayload<ExtArgs>
      picks: Prisma.$RunPickPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      runId: string
      tokenAddress: string
      /**
       * The pool prices are read from: the token's deepest one.
       */
      poolAddress: string
      symbol: string
      name: string
      imageUrl: string | null
      coinGeckoId: string | null
      dex: string | null
      source: $Enums.RunTokenSource
      heat: number
      priceUsd: number
      liquidityUsd: number
      fdvUsd: number | null
      volume24hUsd: number
      change1hPct: number
      change24hPct: number
      uniqueTraders1h: number
      poolCreatedAt: Date
    }, ExtArgs["result"]["runToken"]>
    composites: {}
  }

  type RunTokenGetPayload<S extends boolean | null | undefined | RunTokenDefaultArgs> = $Result.GetResult<Prisma.$RunTokenPayload, S>

  type RunTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RunTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RunTokenCountAggregateInputType | true
    }

  export interface RunTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RunToken'], meta: { name: 'RunToken' } }
    /**
     * Find zero or one RunToken that matches the filter.
     * @param {RunTokenFindUniqueArgs} args - Arguments to find a RunToken
     * @example
     * // Get one RunToken
     * const runToken = await prisma.runToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RunTokenFindUniqueArgs>(args: SelectSubset<T, RunTokenFindUniqueArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RunToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RunTokenFindUniqueOrThrowArgs} args - Arguments to find a RunToken
     * @example
     * // Get one RunToken
     * const runToken = await prisma.runToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RunTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, RunTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenFindFirstArgs} args - Arguments to find a RunToken
     * @example
     * // Get one RunToken
     * const runToken = await prisma.runToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RunTokenFindFirstArgs>(args?: SelectSubset<T, RunTokenFindFirstArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenFindFirstOrThrowArgs} args - Arguments to find a RunToken
     * @example
     * // Get one RunToken
     * const runToken = await prisma.runToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RunTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, RunTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RunTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RunTokens
     * const runTokens = await prisma.runToken.findMany()
     * 
     * // Get first 10 RunTokens
     * const runTokens = await prisma.runToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const runTokenWithIdOnly = await prisma.runToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RunTokenFindManyArgs>(args?: SelectSubset<T, RunTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RunToken.
     * @param {RunTokenCreateArgs} args - Arguments to create a RunToken.
     * @example
     * // Create one RunToken
     * const RunToken = await prisma.runToken.create({
     *   data: {
     *     // ... data to create a RunToken
     *   }
     * })
     * 
     */
    create<T extends RunTokenCreateArgs>(args: SelectSubset<T, RunTokenCreateArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RunTokens.
     * @param {RunTokenCreateManyArgs} args - Arguments to create many RunTokens.
     * @example
     * // Create many RunTokens
     * const runToken = await prisma.runToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RunTokenCreateManyArgs>(args?: SelectSubset<T, RunTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RunTokens and returns the data saved in the database.
     * @param {RunTokenCreateManyAndReturnArgs} args - Arguments to create many RunTokens.
     * @example
     * // Create many RunTokens
     * const runToken = await prisma.runToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RunTokens and only return the `id`
     * const runTokenWithIdOnly = await prisma.runToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RunTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, RunTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RunToken.
     * @param {RunTokenDeleteArgs} args - Arguments to delete one RunToken.
     * @example
     * // Delete one RunToken
     * const RunToken = await prisma.runToken.delete({
     *   where: {
     *     // ... filter to delete one RunToken
     *   }
     * })
     * 
     */
    delete<T extends RunTokenDeleteArgs>(args: SelectSubset<T, RunTokenDeleteArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RunToken.
     * @param {RunTokenUpdateArgs} args - Arguments to update one RunToken.
     * @example
     * // Update one RunToken
     * const runToken = await prisma.runToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RunTokenUpdateArgs>(args: SelectSubset<T, RunTokenUpdateArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RunTokens.
     * @param {RunTokenDeleteManyArgs} args - Arguments to filter RunTokens to delete.
     * @example
     * // Delete a few RunTokens
     * const { count } = await prisma.runToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RunTokenDeleteManyArgs>(args?: SelectSubset<T, RunTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RunTokens
     * const runToken = await prisma.runToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RunTokenUpdateManyArgs>(args: SelectSubset<T, RunTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunTokens and returns the data updated in the database.
     * @param {RunTokenUpdateManyAndReturnArgs} args - Arguments to update many RunTokens.
     * @example
     * // Update many RunTokens
     * const runToken = await prisma.runToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RunTokens and only return the `id`
     * const runTokenWithIdOnly = await prisma.runToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RunTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, RunTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RunToken.
     * @param {RunTokenUpsertArgs} args - Arguments to update or create a RunToken.
     * @example
     * // Update or create a RunToken
     * const runToken = await prisma.runToken.upsert({
     *   create: {
     *     // ... data to create a RunToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RunToken we want to update
     *   }
     * })
     */
    upsert<T extends RunTokenUpsertArgs>(args: SelectSubset<T, RunTokenUpsertArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RunTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenCountArgs} args - Arguments to filter RunTokens to count.
     * @example
     * // Count the number of RunTokens
     * const count = await prisma.runToken.count({
     *   where: {
     *     // ... the filter for the RunTokens we want to count
     *   }
     * })
    **/
    count<T extends RunTokenCountArgs>(
      args?: Subset<T, RunTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RunTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RunToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RunTokenAggregateArgs>(args: Subset<T, RunTokenAggregateArgs>): Prisma.PrismaPromise<GetRunTokenAggregateType<T>>

    /**
     * Group by RunToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RunTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RunTokenGroupByArgs['orderBy'] }
        : { orderBy?: RunTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RunTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRunTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RunToken model
   */
  readonly fields: RunTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RunToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RunTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    run<T extends RunDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RunDefaultArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    picks<T extends RunToken$picksArgs<ExtArgs> = {}>(args?: Subset<T, RunToken$picksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RunToken model
   */
  interface RunTokenFieldRefs {
    readonly id: FieldRef<"RunToken", 'String'>
    readonly runId: FieldRef<"RunToken", 'String'>
    readonly tokenAddress: FieldRef<"RunToken", 'String'>
    readonly poolAddress: FieldRef<"RunToken", 'String'>
    readonly symbol: FieldRef<"RunToken", 'String'>
    readonly name: FieldRef<"RunToken", 'String'>
    readonly imageUrl: FieldRef<"RunToken", 'String'>
    readonly coinGeckoId: FieldRef<"RunToken", 'String'>
    readonly dex: FieldRef<"RunToken", 'String'>
    readonly source: FieldRef<"RunToken", 'RunTokenSource'>
    readonly heat: FieldRef<"RunToken", 'Int'>
    readonly priceUsd: FieldRef<"RunToken", 'Float'>
    readonly liquidityUsd: FieldRef<"RunToken", 'Float'>
    readonly fdvUsd: FieldRef<"RunToken", 'Float'>
    readonly volume24hUsd: FieldRef<"RunToken", 'Float'>
    readonly change1hPct: FieldRef<"RunToken", 'Float'>
    readonly change24hPct: FieldRef<"RunToken", 'Float'>
    readonly uniqueTraders1h: FieldRef<"RunToken", 'Int'>
    readonly poolCreatedAt: FieldRef<"RunToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RunToken findUnique
   */
  export type RunTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter, which RunToken to fetch.
     */
    where: RunTokenWhereUniqueInput
  }

  /**
   * RunToken findUniqueOrThrow
   */
  export type RunTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter, which RunToken to fetch.
     */
    where: RunTokenWhereUniqueInput
  }

  /**
   * RunToken findFirst
   */
  export type RunTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter, which RunToken to fetch.
     */
    where?: RunTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunTokens to fetch.
     */
    orderBy?: RunTokenOrderByWithRelationInput | RunTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunTokens.
     */
    cursor?: RunTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunTokens.
     */
    distinct?: RunTokenScalarFieldEnum | RunTokenScalarFieldEnum[]
  }

  /**
   * RunToken findFirstOrThrow
   */
  export type RunTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter, which RunToken to fetch.
     */
    where?: RunTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunTokens to fetch.
     */
    orderBy?: RunTokenOrderByWithRelationInput | RunTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunTokens.
     */
    cursor?: RunTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunTokens.
     */
    distinct?: RunTokenScalarFieldEnum | RunTokenScalarFieldEnum[]
  }

  /**
   * RunToken findMany
   */
  export type RunTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter, which RunTokens to fetch.
     */
    where?: RunTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunTokens to fetch.
     */
    orderBy?: RunTokenOrderByWithRelationInput | RunTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RunTokens.
     */
    cursor?: RunTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunTokens.
     */
    skip?: number
    distinct?: RunTokenScalarFieldEnum | RunTokenScalarFieldEnum[]
  }

  /**
   * RunToken create
   */
  export type RunTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a RunToken.
     */
    data: XOR<RunTokenCreateInput, RunTokenUncheckedCreateInput>
  }

  /**
   * RunToken createMany
   */
  export type RunTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RunTokens.
     */
    data: RunTokenCreateManyInput | RunTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RunToken createManyAndReturn
   */
  export type RunTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * The data used to create many RunTokens.
     */
    data: RunTokenCreateManyInput | RunTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunToken update
   */
  export type RunTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a RunToken.
     */
    data: XOR<RunTokenUpdateInput, RunTokenUncheckedUpdateInput>
    /**
     * Choose, which RunToken to update.
     */
    where: RunTokenWhereUniqueInput
  }

  /**
   * RunToken updateMany
   */
  export type RunTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RunTokens.
     */
    data: XOR<RunTokenUpdateManyMutationInput, RunTokenUncheckedUpdateManyInput>
    /**
     * Filter which RunTokens to update
     */
    where?: RunTokenWhereInput
    /**
     * Limit how many RunTokens to update.
     */
    limit?: number
  }

  /**
   * RunToken updateManyAndReturn
   */
  export type RunTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * The data used to update RunTokens.
     */
    data: XOR<RunTokenUpdateManyMutationInput, RunTokenUncheckedUpdateManyInput>
    /**
     * Filter which RunTokens to update
     */
    where?: RunTokenWhereInput
    /**
     * Limit how many RunTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunToken upsert
   */
  export type RunTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the RunToken to update in case it exists.
     */
    where: RunTokenWhereUniqueInput
    /**
     * In case the RunToken found by the `where` argument doesn't exist, create a new RunToken with this data.
     */
    create: XOR<RunTokenCreateInput, RunTokenUncheckedCreateInput>
    /**
     * In case the RunToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RunTokenUpdateInput, RunTokenUncheckedUpdateInput>
  }

  /**
   * RunToken delete
   */
  export type RunTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
    /**
     * Filter which RunToken to delete.
     */
    where: RunTokenWhereUniqueInput
  }

  /**
   * RunToken deleteMany
   */
  export type RunTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunTokens to delete
     */
    where?: RunTokenWhereInput
    /**
     * Limit how many RunTokens to delete.
     */
    limit?: number
  }

  /**
   * RunToken.picks
   */
  export type RunToken$picksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    where?: RunPickWhereInput
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    cursor?: RunPickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunPickScalarFieldEnum | RunPickScalarFieldEnum[]
  }

  /**
   * RunToken without action
   */
  export type RunTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunToken
     */
    select?: RunTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunToken
     */
    omit?: RunTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunTokenInclude<ExtArgs> | null
  }


  /**
   * Model RunEntry
   */

  export type AggregateRunEntry = {
    _count: RunEntryCountAggregateOutputType | null
    _avg: RunEntryAvgAggregateOutputType | null
    _sum: RunEntrySumAggregateOutputType | null
    _min: RunEntryMinAggregateOutputType | null
    _max: RunEntryMaxAggregateOutputType | null
  }

  export type RunEntryAvgAggregateOutputType = {
    finalScore: number | null
    finalRank: number | null
  }

  export type RunEntrySumAggregateOutputType = {
    finalScore: number | null
    finalRank: number | null
  }

  export type RunEntryMinAggregateOutputType = {
    id: string | null
    runId: string | null
    userId: string | null
    isBot: boolean | null
    displayName: string | null
    finalScore: number | null
    finalRank: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunEntryMaxAggregateOutputType = {
    id: string | null
    runId: string | null
    userId: string | null
    isBot: boolean | null
    displayName: string | null
    finalScore: number | null
    finalRank: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunEntryCountAggregateOutputType = {
    id: number
    runId: number
    userId: number
    isBot: number
    displayName: number
    finalScore: number
    finalRank: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RunEntryAvgAggregateInputType = {
    finalScore?: true
    finalRank?: true
  }

  export type RunEntrySumAggregateInputType = {
    finalScore?: true
    finalRank?: true
  }

  export type RunEntryMinAggregateInputType = {
    id?: true
    runId?: true
    userId?: true
    isBot?: true
    displayName?: true
    finalScore?: true
    finalRank?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunEntryMaxAggregateInputType = {
    id?: true
    runId?: true
    userId?: true
    isBot?: true
    displayName?: true
    finalScore?: true
    finalRank?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunEntryCountAggregateInputType = {
    id?: true
    runId?: true
    userId?: true
    isBot?: true
    displayName?: true
    finalScore?: true
    finalRank?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RunEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunEntry to aggregate.
     */
    where?: RunEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunEntries to fetch.
     */
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RunEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RunEntries
    **/
    _count?: true | RunEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RunEntryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RunEntrySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RunEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RunEntryMaxAggregateInputType
  }

  export type GetRunEntryAggregateType<T extends RunEntryAggregateArgs> = {
        [P in keyof T & keyof AggregateRunEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRunEntry[P]>
      : GetScalarType<T[P], AggregateRunEntry[P]>
  }




  export type RunEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunEntryWhereInput
    orderBy?: RunEntryOrderByWithAggregationInput | RunEntryOrderByWithAggregationInput[]
    by: RunEntryScalarFieldEnum[] | RunEntryScalarFieldEnum
    having?: RunEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RunEntryCountAggregateInputType | true
    _avg?: RunEntryAvgAggregateInputType
    _sum?: RunEntrySumAggregateInputType
    _min?: RunEntryMinAggregateInputType
    _max?: RunEntryMaxAggregateInputType
  }

  export type RunEntryGroupByOutputType = {
    id: string
    runId: string
    userId: string | null
    isBot: boolean
    displayName: string
    finalScore: number | null
    finalRank: number | null
    createdAt: Date
    updatedAt: Date
    _count: RunEntryCountAggregateOutputType | null
    _avg: RunEntryAvgAggregateOutputType | null
    _sum: RunEntrySumAggregateOutputType | null
    _min: RunEntryMinAggregateOutputType | null
    _max: RunEntryMaxAggregateOutputType | null
  }

  type GetRunEntryGroupByPayload<T extends RunEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RunEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RunEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RunEntryGroupByOutputType[P]>
            : GetScalarType<T[P], RunEntryGroupByOutputType[P]>
        }
      >
    >


  export type RunEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    userId?: boolean
    isBot?: boolean
    displayName?: boolean
    finalScore?: boolean
    finalRank?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
    picks?: boolean | RunEntry$picksArgs<ExtArgs>
    payment?: boolean | RunEntry$paymentArgs<ExtArgs>
    _count?: boolean | RunEntryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runEntry"]>

  export type RunEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    userId?: boolean
    isBot?: boolean
    displayName?: boolean
    finalScore?: boolean
    finalRank?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
  }, ExtArgs["result"]["runEntry"]>

  export type RunEntrySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    runId?: boolean
    userId?: boolean
    isBot?: boolean
    displayName?: boolean
    finalScore?: boolean
    finalRank?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
  }, ExtArgs["result"]["runEntry"]>

  export type RunEntrySelectScalar = {
    id?: boolean
    runId?: boolean
    userId?: boolean
    isBot?: boolean
    displayName?: boolean
    finalScore?: boolean
    finalRank?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RunEntryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "runId" | "userId" | "isBot" | "displayName" | "finalScore" | "finalRank" | "createdAt" | "updatedAt", ExtArgs["result"]["runEntry"]>
  export type RunEntryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
    picks?: boolean | RunEntry$picksArgs<ExtArgs>
    payment?: boolean | RunEntry$paymentArgs<ExtArgs>
    _count?: boolean | RunEntryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RunEntryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
  }
  export type RunEntryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | RunDefaultArgs<ExtArgs>
    user?: boolean | RunEntry$userArgs<ExtArgs>
  }

  export type $RunEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RunEntry"
    objects: {
      run: Prisma.$RunPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs> | null
      picks: Prisma.$RunPickPayload<ExtArgs>[]
      payment: Prisma.$RunPaymentPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      runId: string
      userId: string | null
      isBot: boolean
      displayName: string
      finalScore: number | null
      finalRank: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["runEntry"]>
    composites: {}
  }

  type RunEntryGetPayload<S extends boolean | null | undefined | RunEntryDefaultArgs> = $Result.GetResult<Prisma.$RunEntryPayload, S>

  type RunEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RunEntryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RunEntryCountAggregateInputType | true
    }

  export interface RunEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RunEntry'], meta: { name: 'RunEntry' } }
    /**
     * Find zero or one RunEntry that matches the filter.
     * @param {RunEntryFindUniqueArgs} args - Arguments to find a RunEntry
     * @example
     * // Get one RunEntry
     * const runEntry = await prisma.runEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RunEntryFindUniqueArgs>(args: SelectSubset<T, RunEntryFindUniqueArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RunEntry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RunEntryFindUniqueOrThrowArgs} args - Arguments to find a RunEntry
     * @example
     * // Get one RunEntry
     * const runEntry = await prisma.runEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RunEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, RunEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryFindFirstArgs} args - Arguments to find a RunEntry
     * @example
     * // Get one RunEntry
     * const runEntry = await prisma.runEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RunEntryFindFirstArgs>(args?: SelectSubset<T, RunEntryFindFirstArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryFindFirstOrThrowArgs} args - Arguments to find a RunEntry
     * @example
     * // Get one RunEntry
     * const runEntry = await prisma.runEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RunEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, RunEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RunEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RunEntries
     * const runEntries = await prisma.runEntry.findMany()
     * 
     * // Get first 10 RunEntries
     * const runEntries = await prisma.runEntry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const runEntryWithIdOnly = await prisma.runEntry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RunEntryFindManyArgs>(args?: SelectSubset<T, RunEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RunEntry.
     * @param {RunEntryCreateArgs} args - Arguments to create a RunEntry.
     * @example
     * // Create one RunEntry
     * const RunEntry = await prisma.runEntry.create({
     *   data: {
     *     // ... data to create a RunEntry
     *   }
     * })
     * 
     */
    create<T extends RunEntryCreateArgs>(args: SelectSubset<T, RunEntryCreateArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RunEntries.
     * @param {RunEntryCreateManyArgs} args - Arguments to create many RunEntries.
     * @example
     * // Create many RunEntries
     * const runEntry = await prisma.runEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RunEntryCreateManyArgs>(args?: SelectSubset<T, RunEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RunEntries and returns the data saved in the database.
     * @param {RunEntryCreateManyAndReturnArgs} args - Arguments to create many RunEntries.
     * @example
     * // Create many RunEntries
     * const runEntry = await prisma.runEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RunEntries and only return the `id`
     * const runEntryWithIdOnly = await prisma.runEntry.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RunEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, RunEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RunEntry.
     * @param {RunEntryDeleteArgs} args - Arguments to delete one RunEntry.
     * @example
     * // Delete one RunEntry
     * const RunEntry = await prisma.runEntry.delete({
     *   where: {
     *     // ... filter to delete one RunEntry
     *   }
     * })
     * 
     */
    delete<T extends RunEntryDeleteArgs>(args: SelectSubset<T, RunEntryDeleteArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RunEntry.
     * @param {RunEntryUpdateArgs} args - Arguments to update one RunEntry.
     * @example
     * // Update one RunEntry
     * const runEntry = await prisma.runEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RunEntryUpdateArgs>(args: SelectSubset<T, RunEntryUpdateArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RunEntries.
     * @param {RunEntryDeleteManyArgs} args - Arguments to filter RunEntries to delete.
     * @example
     * // Delete a few RunEntries
     * const { count } = await prisma.runEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RunEntryDeleteManyArgs>(args?: SelectSubset<T, RunEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RunEntries
     * const runEntry = await prisma.runEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RunEntryUpdateManyArgs>(args: SelectSubset<T, RunEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunEntries and returns the data updated in the database.
     * @param {RunEntryUpdateManyAndReturnArgs} args - Arguments to update many RunEntries.
     * @example
     * // Update many RunEntries
     * const runEntry = await prisma.runEntry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RunEntries and only return the `id`
     * const runEntryWithIdOnly = await prisma.runEntry.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RunEntryUpdateManyAndReturnArgs>(args: SelectSubset<T, RunEntryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RunEntry.
     * @param {RunEntryUpsertArgs} args - Arguments to update or create a RunEntry.
     * @example
     * // Update or create a RunEntry
     * const runEntry = await prisma.runEntry.upsert({
     *   create: {
     *     // ... data to create a RunEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RunEntry we want to update
     *   }
     * })
     */
    upsert<T extends RunEntryUpsertArgs>(args: SelectSubset<T, RunEntryUpsertArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RunEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryCountArgs} args - Arguments to filter RunEntries to count.
     * @example
     * // Count the number of RunEntries
     * const count = await prisma.runEntry.count({
     *   where: {
     *     // ... the filter for the RunEntries we want to count
     *   }
     * })
    **/
    count<T extends RunEntryCountArgs>(
      args?: Subset<T, RunEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RunEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RunEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RunEntryAggregateArgs>(args: Subset<T, RunEntryAggregateArgs>): Prisma.PrismaPromise<GetRunEntryAggregateType<T>>

    /**
     * Group by RunEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunEntryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RunEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RunEntryGroupByArgs['orderBy'] }
        : { orderBy?: RunEntryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RunEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRunEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RunEntry model
   */
  readonly fields: RunEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RunEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RunEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    run<T extends RunDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RunDefaultArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends RunEntry$userArgs<ExtArgs> = {}>(args?: Subset<T, RunEntry$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    picks<T extends RunEntry$picksArgs<ExtArgs> = {}>(args?: Subset<T, RunEntry$picksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    payment<T extends RunEntry$paymentArgs<ExtArgs> = {}>(args?: Subset<T, RunEntry$paymentArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RunEntry model
   */
  interface RunEntryFieldRefs {
    readonly id: FieldRef<"RunEntry", 'String'>
    readonly runId: FieldRef<"RunEntry", 'String'>
    readonly userId: FieldRef<"RunEntry", 'String'>
    readonly isBot: FieldRef<"RunEntry", 'Boolean'>
    readonly displayName: FieldRef<"RunEntry", 'String'>
    readonly finalScore: FieldRef<"RunEntry", 'Float'>
    readonly finalRank: FieldRef<"RunEntry", 'Int'>
    readonly createdAt: FieldRef<"RunEntry", 'DateTime'>
    readonly updatedAt: FieldRef<"RunEntry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RunEntry findUnique
   */
  export type RunEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter, which RunEntry to fetch.
     */
    where: RunEntryWhereUniqueInput
  }

  /**
   * RunEntry findUniqueOrThrow
   */
  export type RunEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter, which RunEntry to fetch.
     */
    where: RunEntryWhereUniqueInput
  }

  /**
   * RunEntry findFirst
   */
  export type RunEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter, which RunEntry to fetch.
     */
    where?: RunEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunEntries to fetch.
     */
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunEntries.
     */
    cursor?: RunEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunEntries.
     */
    distinct?: RunEntryScalarFieldEnum | RunEntryScalarFieldEnum[]
  }

  /**
   * RunEntry findFirstOrThrow
   */
  export type RunEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter, which RunEntry to fetch.
     */
    where?: RunEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunEntries to fetch.
     */
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunEntries.
     */
    cursor?: RunEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunEntries.
     */
    distinct?: RunEntryScalarFieldEnum | RunEntryScalarFieldEnum[]
  }

  /**
   * RunEntry findMany
   */
  export type RunEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter, which RunEntries to fetch.
     */
    where?: RunEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunEntries to fetch.
     */
    orderBy?: RunEntryOrderByWithRelationInput | RunEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RunEntries.
     */
    cursor?: RunEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunEntries.
     */
    skip?: number
    distinct?: RunEntryScalarFieldEnum | RunEntryScalarFieldEnum[]
  }

  /**
   * RunEntry create
   */
  export type RunEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * The data needed to create a RunEntry.
     */
    data: XOR<RunEntryCreateInput, RunEntryUncheckedCreateInput>
  }

  /**
   * RunEntry createMany
   */
  export type RunEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RunEntries.
     */
    data: RunEntryCreateManyInput | RunEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RunEntry createManyAndReturn
   */
  export type RunEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * The data used to create many RunEntries.
     */
    data: RunEntryCreateManyInput | RunEntryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunEntry update
   */
  export type RunEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * The data needed to update a RunEntry.
     */
    data: XOR<RunEntryUpdateInput, RunEntryUncheckedUpdateInput>
    /**
     * Choose, which RunEntry to update.
     */
    where: RunEntryWhereUniqueInput
  }

  /**
   * RunEntry updateMany
   */
  export type RunEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RunEntries.
     */
    data: XOR<RunEntryUpdateManyMutationInput, RunEntryUncheckedUpdateManyInput>
    /**
     * Filter which RunEntries to update
     */
    where?: RunEntryWhereInput
    /**
     * Limit how many RunEntries to update.
     */
    limit?: number
  }

  /**
   * RunEntry updateManyAndReturn
   */
  export type RunEntryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * The data used to update RunEntries.
     */
    data: XOR<RunEntryUpdateManyMutationInput, RunEntryUncheckedUpdateManyInput>
    /**
     * Filter which RunEntries to update
     */
    where?: RunEntryWhereInput
    /**
     * Limit how many RunEntries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunEntry upsert
   */
  export type RunEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * The filter to search for the RunEntry to update in case it exists.
     */
    where: RunEntryWhereUniqueInput
    /**
     * In case the RunEntry found by the `where` argument doesn't exist, create a new RunEntry with this data.
     */
    create: XOR<RunEntryCreateInput, RunEntryUncheckedCreateInput>
    /**
     * In case the RunEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RunEntryUpdateInput, RunEntryUncheckedUpdateInput>
  }

  /**
   * RunEntry delete
   */
  export type RunEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    /**
     * Filter which RunEntry to delete.
     */
    where: RunEntryWhereUniqueInput
  }

  /**
   * RunEntry deleteMany
   */
  export type RunEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunEntries to delete
     */
    where?: RunEntryWhereInput
    /**
     * Limit how many RunEntries to delete.
     */
    limit?: number
  }

  /**
   * RunEntry.user
   */
  export type RunEntry$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * RunEntry.picks
   */
  export type RunEntry$picksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    where?: RunPickWhereInput
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    cursor?: RunPickWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RunPickScalarFieldEnum | RunPickScalarFieldEnum[]
  }

  /**
   * RunEntry.payment
   */
  export type RunEntry$paymentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    where?: RunPaymentWhereInput
  }

  /**
   * RunEntry without action
   */
  export type RunEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
  }


  /**
   * Model RunPick
   */

  export type AggregateRunPick = {
    _count: RunPickCountAggregateOutputType | null
    _avg: RunPickAvgAggregateOutputType | null
    _sum: RunPickSumAggregateOutputType | null
    _min: RunPickMinAggregateOutputType | null
    _max: RunPickMaxAggregateOutputType | null
  }

  export type RunPickAvgAggregateOutputType = {
    slot: number | null
    fromTick: number | null
    toTick: number | null
  }

  export type RunPickSumAggregateOutputType = {
    slot: number | null
    fromTick: number | null
    toTick: number | null
  }

  export type RunPickMinAggregateOutputType = {
    id: string | null
    entryId: string | null
    runTokenId: string | null
    role: $Enums.RunPickRole | null
    slot: number | null
    fromTick: number | null
    toTick: number | null
    endReason: $Enums.RunPickEnd | null
  }

  export type RunPickMaxAggregateOutputType = {
    id: string | null
    entryId: string | null
    runTokenId: string | null
    role: $Enums.RunPickRole | null
    slot: number | null
    fromTick: number | null
    toTick: number | null
    endReason: $Enums.RunPickEnd | null
  }

  export type RunPickCountAggregateOutputType = {
    id: number
    entryId: number
    runTokenId: number
    role: number
    slot: number
    fromTick: number
    toTick: number
    endReason: number
    _all: number
  }


  export type RunPickAvgAggregateInputType = {
    slot?: true
    fromTick?: true
    toTick?: true
  }

  export type RunPickSumAggregateInputType = {
    slot?: true
    fromTick?: true
    toTick?: true
  }

  export type RunPickMinAggregateInputType = {
    id?: true
    entryId?: true
    runTokenId?: true
    role?: true
    slot?: true
    fromTick?: true
    toTick?: true
    endReason?: true
  }

  export type RunPickMaxAggregateInputType = {
    id?: true
    entryId?: true
    runTokenId?: true
    role?: true
    slot?: true
    fromTick?: true
    toTick?: true
    endReason?: true
  }

  export type RunPickCountAggregateInputType = {
    id?: true
    entryId?: true
    runTokenId?: true
    role?: true
    slot?: true
    fromTick?: true
    toTick?: true
    endReason?: true
    _all?: true
  }

  export type RunPickAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunPick to aggregate.
     */
    where?: RunPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPicks to fetch.
     */
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RunPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RunPicks
    **/
    _count?: true | RunPickCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RunPickAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RunPickSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RunPickMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RunPickMaxAggregateInputType
  }

  export type GetRunPickAggregateType<T extends RunPickAggregateArgs> = {
        [P in keyof T & keyof AggregateRunPick]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRunPick[P]>
      : GetScalarType<T[P], AggregateRunPick[P]>
  }




  export type RunPickGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPickWhereInput
    orderBy?: RunPickOrderByWithAggregationInput | RunPickOrderByWithAggregationInput[]
    by: RunPickScalarFieldEnum[] | RunPickScalarFieldEnum
    having?: RunPickScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RunPickCountAggregateInputType | true
    _avg?: RunPickAvgAggregateInputType
    _sum?: RunPickSumAggregateInputType
    _min?: RunPickMinAggregateInputType
    _max?: RunPickMaxAggregateInputType
  }

  export type RunPickGroupByOutputType = {
    id: string
    entryId: string
    runTokenId: string
    role: $Enums.RunPickRole
    slot: number
    fromTick: number | null
    toTick: number | null
    endReason: $Enums.RunPickEnd | null
    _count: RunPickCountAggregateOutputType | null
    _avg: RunPickAvgAggregateOutputType | null
    _sum: RunPickSumAggregateOutputType | null
    _min: RunPickMinAggregateOutputType | null
    _max: RunPickMaxAggregateOutputType | null
  }

  type GetRunPickGroupByPayload<T extends RunPickGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RunPickGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RunPickGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RunPickGroupByOutputType[P]>
            : GetScalarType<T[P], RunPickGroupByOutputType[P]>
        }
      >
    >


  export type RunPickSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    entryId?: boolean
    runTokenId?: boolean
    role?: boolean
    slot?: boolean
    fromTick?: boolean
    toTick?: boolean
    endReason?: boolean
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runPick"]>

  export type RunPickSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    entryId?: boolean
    runTokenId?: boolean
    role?: boolean
    slot?: boolean
    fromTick?: boolean
    toTick?: boolean
    endReason?: boolean
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runPick"]>

  export type RunPickSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    entryId?: boolean
    runTokenId?: boolean
    role?: boolean
    slot?: boolean
    fromTick?: boolean
    toTick?: boolean
    endReason?: boolean
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["runPick"]>

  export type RunPickSelectScalar = {
    id?: boolean
    entryId?: boolean
    runTokenId?: boolean
    role?: boolean
    slot?: boolean
    fromTick?: boolean
    toTick?: boolean
    endReason?: boolean
  }

  export type RunPickOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "entryId" | "runTokenId" | "role" | "slot" | "fromTick" | "toTick" | "endReason", ExtArgs["result"]["runPick"]>
  export type RunPickInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }
  export type RunPickIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }
  export type RunPickIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entry?: boolean | RunEntryDefaultArgs<ExtArgs>
    runToken?: boolean | RunTokenDefaultArgs<ExtArgs>
  }

  export type $RunPickPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RunPick"
    objects: {
      entry: Prisma.$RunEntryPayload<ExtArgs>
      runToken: Prisma.$RunTokenPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      entryId: string
      runTokenId: string
      role: $Enums.RunPickRole
      slot: number
      /**
       * Tick this pick joined at by a Swap. Null means drafted before the bell.
       */
      fromTick: number | null
      /**
       * Tick this pick stopped scoring at. Null means still scoring.
       */
      toTick: number | null
      endReason: $Enums.RunPickEnd | null
    }, ExtArgs["result"]["runPick"]>
    composites: {}
  }

  type RunPickGetPayload<S extends boolean | null | undefined | RunPickDefaultArgs> = $Result.GetResult<Prisma.$RunPickPayload, S>

  type RunPickCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RunPickFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RunPickCountAggregateInputType | true
    }

  export interface RunPickDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RunPick'], meta: { name: 'RunPick' } }
    /**
     * Find zero or one RunPick that matches the filter.
     * @param {RunPickFindUniqueArgs} args - Arguments to find a RunPick
     * @example
     * // Get one RunPick
     * const runPick = await prisma.runPick.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RunPickFindUniqueArgs>(args: SelectSubset<T, RunPickFindUniqueArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RunPick that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RunPickFindUniqueOrThrowArgs} args - Arguments to find a RunPick
     * @example
     * // Get one RunPick
     * const runPick = await prisma.runPick.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RunPickFindUniqueOrThrowArgs>(args: SelectSubset<T, RunPickFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunPick that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickFindFirstArgs} args - Arguments to find a RunPick
     * @example
     * // Get one RunPick
     * const runPick = await prisma.runPick.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RunPickFindFirstArgs>(args?: SelectSubset<T, RunPickFindFirstArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunPick that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickFindFirstOrThrowArgs} args - Arguments to find a RunPick
     * @example
     * // Get one RunPick
     * const runPick = await prisma.runPick.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RunPickFindFirstOrThrowArgs>(args?: SelectSubset<T, RunPickFindFirstOrThrowArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RunPicks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RunPicks
     * const runPicks = await prisma.runPick.findMany()
     * 
     * // Get first 10 RunPicks
     * const runPicks = await prisma.runPick.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const runPickWithIdOnly = await prisma.runPick.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RunPickFindManyArgs>(args?: SelectSubset<T, RunPickFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RunPick.
     * @param {RunPickCreateArgs} args - Arguments to create a RunPick.
     * @example
     * // Create one RunPick
     * const RunPick = await prisma.runPick.create({
     *   data: {
     *     // ... data to create a RunPick
     *   }
     * })
     * 
     */
    create<T extends RunPickCreateArgs>(args: SelectSubset<T, RunPickCreateArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RunPicks.
     * @param {RunPickCreateManyArgs} args - Arguments to create many RunPicks.
     * @example
     * // Create many RunPicks
     * const runPick = await prisma.runPick.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RunPickCreateManyArgs>(args?: SelectSubset<T, RunPickCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RunPicks and returns the data saved in the database.
     * @param {RunPickCreateManyAndReturnArgs} args - Arguments to create many RunPicks.
     * @example
     * // Create many RunPicks
     * const runPick = await prisma.runPick.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RunPicks and only return the `id`
     * const runPickWithIdOnly = await prisma.runPick.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RunPickCreateManyAndReturnArgs>(args?: SelectSubset<T, RunPickCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RunPick.
     * @param {RunPickDeleteArgs} args - Arguments to delete one RunPick.
     * @example
     * // Delete one RunPick
     * const RunPick = await prisma.runPick.delete({
     *   where: {
     *     // ... filter to delete one RunPick
     *   }
     * })
     * 
     */
    delete<T extends RunPickDeleteArgs>(args: SelectSubset<T, RunPickDeleteArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RunPick.
     * @param {RunPickUpdateArgs} args - Arguments to update one RunPick.
     * @example
     * // Update one RunPick
     * const runPick = await prisma.runPick.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RunPickUpdateArgs>(args: SelectSubset<T, RunPickUpdateArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RunPicks.
     * @param {RunPickDeleteManyArgs} args - Arguments to filter RunPicks to delete.
     * @example
     * // Delete a few RunPicks
     * const { count } = await prisma.runPick.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RunPickDeleteManyArgs>(args?: SelectSubset<T, RunPickDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunPicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RunPicks
     * const runPick = await prisma.runPick.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RunPickUpdateManyArgs>(args: SelectSubset<T, RunPickUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunPicks and returns the data updated in the database.
     * @param {RunPickUpdateManyAndReturnArgs} args - Arguments to update many RunPicks.
     * @example
     * // Update many RunPicks
     * const runPick = await prisma.runPick.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RunPicks and only return the `id`
     * const runPickWithIdOnly = await prisma.runPick.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RunPickUpdateManyAndReturnArgs>(args: SelectSubset<T, RunPickUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RunPick.
     * @param {RunPickUpsertArgs} args - Arguments to update or create a RunPick.
     * @example
     * // Update or create a RunPick
     * const runPick = await prisma.runPick.upsert({
     *   create: {
     *     // ... data to create a RunPick
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RunPick we want to update
     *   }
     * })
     */
    upsert<T extends RunPickUpsertArgs>(args: SelectSubset<T, RunPickUpsertArgs<ExtArgs>>): Prisma__RunPickClient<$Result.GetResult<Prisma.$RunPickPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RunPicks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickCountArgs} args - Arguments to filter RunPicks to count.
     * @example
     * // Count the number of RunPicks
     * const count = await prisma.runPick.count({
     *   where: {
     *     // ... the filter for the RunPicks we want to count
     *   }
     * })
    **/
    count<T extends RunPickCountArgs>(
      args?: Subset<T, RunPickCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RunPickCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RunPick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RunPickAggregateArgs>(args: Subset<T, RunPickAggregateArgs>): Prisma.PrismaPromise<GetRunPickAggregateType<T>>

    /**
     * Group by RunPick.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPickGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RunPickGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RunPickGroupByArgs['orderBy'] }
        : { orderBy?: RunPickGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RunPickGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRunPickGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RunPick model
   */
  readonly fields: RunPickFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RunPick.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RunPickClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    entry<T extends RunEntryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RunEntryDefaultArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    runToken<T extends RunTokenDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RunTokenDefaultArgs<ExtArgs>>): Prisma__RunTokenClient<$Result.GetResult<Prisma.$RunTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RunPick model
   */
  interface RunPickFieldRefs {
    readonly id: FieldRef<"RunPick", 'String'>
    readonly entryId: FieldRef<"RunPick", 'String'>
    readonly runTokenId: FieldRef<"RunPick", 'String'>
    readonly role: FieldRef<"RunPick", 'RunPickRole'>
    readonly slot: FieldRef<"RunPick", 'Int'>
    readonly fromTick: FieldRef<"RunPick", 'Int'>
    readonly toTick: FieldRef<"RunPick", 'Int'>
    readonly endReason: FieldRef<"RunPick", 'RunPickEnd'>
  }
    

  // Custom InputTypes
  /**
   * RunPick findUnique
   */
  export type RunPickFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter, which RunPick to fetch.
     */
    where: RunPickWhereUniqueInput
  }

  /**
   * RunPick findUniqueOrThrow
   */
  export type RunPickFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter, which RunPick to fetch.
     */
    where: RunPickWhereUniqueInput
  }

  /**
   * RunPick findFirst
   */
  export type RunPickFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter, which RunPick to fetch.
     */
    where?: RunPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPicks to fetch.
     */
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunPicks.
     */
    cursor?: RunPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunPicks.
     */
    distinct?: RunPickScalarFieldEnum | RunPickScalarFieldEnum[]
  }

  /**
   * RunPick findFirstOrThrow
   */
  export type RunPickFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter, which RunPick to fetch.
     */
    where?: RunPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPicks to fetch.
     */
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunPicks.
     */
    cursor?: RunPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPicks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunPicks.
     */
    distinct?: RunPickScalarFieldEnum | RunPickScalarFieldEnum[]
  }

  /**
   * RunPick findMany
   */
  export type RunPickFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter, which RunPicks to fetch.
     */
    where?: RunPickWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPicks to fetch.
     */
    orderBy?: RunPickOrderByWithRelationInput | RunPickOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RunPicks.
     */
    cursor?: RunPickWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPicks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPicks.
     */
    skip?: number
    distinct?: RunPickScalarFieldEnum | RunPickScalarFieldEnum[]
  }

  /**
   * RunPick create
   */
  export type RunPickCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * The data needed to create a RunPick.
     */
    data: XOR<RunPickCreateInput, RunPickUncheckedCreateInput>
  }

  /**
   * RunPick createMany
   */
  export type RunPickCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RunPicks.
     */
    data: RunPickCreateManyInput | RunPickCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RunPick createManyAndReturn
   */
  export type RunPickCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * The data used to create many RunPicks.
     */
    data: RunPickCreateManyInput | RunPickCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunPick update
   */
  export type RunPickUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * The data needed to update a RunPick.
     */
    data: XOR<RunPickUpdateInput, RunPickUncheckedUpdateInput>
    /**
     * Choose, which RunPick to update.
     */
    where: RunPickWhereUniqueInput
  }

  /**
   * RunPick updateMany
   */
  export type RunPickUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RunPicks.
     */
    data: XOR<RunPickUpdateManyMutationInput, RunPickUncheckedUpdateManyInput>
    /**
     * Filter which RunPicks to update
     */
    where?: RunPickWhereInput
    /**
     * Limit how many RunPicks to update.
     */
    limit?: number
  }

  /**
   * RunPick updateManyAndReturn
   */
  export type RunPickUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * The data used to update RunPicks.
     */
    data: XOR<RunPickUpdateManyMutationInput, RunPickUncheckedUpdateManyInput>
    /**
     * Filter which RunPicks to update
     */
    where?: RunPickWhereInput
    /**
     * Limit how many RunPicks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunPick upsert
   */
  export type RunPickUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * The filter to search for the RunPick to update in case it exists.
     */
    where: RunPickWhereUniqueInput
    /**
     * In case the RunPick found by the `where` argument doesn't exist, create a new RunPick with this data.
     */
    create: XOR<RunPickCreateInput, RunPickUncheckedCreateInput>
    /**
     * In case the RunPick was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RunPickUpdateInput, RunPickUncheckedUpdateInput>
  }

  /**
   * RunPick delete
   */
  export type RunPickDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
    /**
     * Filter which RunPick to delete.
     */
    where: RunPickWhereUniqueInput
  }

  /**
   * RunPick deleteMany
   */
  export type RunPickDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunPicks to delete
     */
    where?: RunPickWhereInput
    /**
     * Limit how many RunPicks to delete.
     */
    limit?: number
  }

  /**
   * RunPick without action
   */
  export type RunPickDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPick
     */
    select?: RunPickSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPick
     */
    omit?: RunPickOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPickInclude<ExtArgs> | null
  }


  /**
   * Model RunPayment
   */

  export type AggregateRunPayment = {
    _count: RunPaymentCountAggregateOutputType | null
    _avg: RunPaymentAvgAggregateOutputType | null
    _sum: RunPaymentSumAggregateOutputType | null
    _min: RunPaymentMinAggregateOutputType | null
    _max: RunPaymentMaxAggregateOutputType | null
  }

  export type RunPaymentAvgAggregateOutputType = {
    amountUsd: Decimal | null
    lamports: number | null
  }

  export type RunPaymentSumAggregateOutputType = {
    amountUsd: Decimal | null
    lamports: bigint | null
  }

  export type RunPaymentMinAggregateOutputType = {
    id: string | null
    userId: string | null
    runId: string | null
    runEntryId: string | null
    amountUsd: Decimal | null
    lamports: bigint | null
    signature: string | null
    status: $Enums.TransactionStatus | null
    confirmationTimeStamp: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunPaymentMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    runId: string | null
    runEntryId: string | null
    amountUsd: Decimal | null
    lamports: bigint | null
    signature: string | null
    status: $Enums.TransactionStatus | null
    confirmationTimeStamp: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RunPaymentCountAggregateOutputType = {
    id: number
    userId: number
    runId: number
    runEntryId: number
    amountUsd: number
    lamports: number
    signature: number
    status: number
    confirmationTimeStamp: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RunPaymentAvgAggregateInputType = {
    amountUsd?: true
    lamports?: true
  }

  export type RunPaymentSumAggregateInputType = {
    amountUsd?: true
    lamports?: true
  }

  export type RunPaymentMinAggregateInputType = {
    id?: true
    userId?: true
    runId?: true
    runEntryId?: true
    amountUsd?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunPaymentMaxAggregateInputType = {
    id?: true
    userId?: true
    runId?: true
    runEntryId?: true
    amountUsd?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RunPaymentCountAggregateInputType = {
    id?: true
    userId?: true
    runId?: true
    runEntryId?: true
    amountUsd?: true
    lamports?: true
    signature?: true
    status?: true
    confirmationTimeStamp?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RunPaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunPayment to aggregate.
     */
    where?: RunPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPayments to fetch.
     */
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RunPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RunPayments
    **/
    _count?: true | RunPaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RunPaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RunPaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RunPaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RunPaymentMaxAggregateInputType
  }

  export type GetRunPaymentAggregateType<T extends RunPaymentAggregateArgs> = {
        [P in keyof T & keyof AggregateRunPayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRunPayment[P]>
      : GetScalarType<T[P], AggregateRunPayment[P]>
  }




  export type RunPaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RunPaymentWhereInput
    orderBy?: RunPaymentOrderByWithAggregationInput | RunPaymentOrderByWithAggregationInput[]
    by: RunPaymentScalarFieldEnum[] | RunPaymentScalarFieldEnum
    having?: RunPaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RunPaymentCountAggregateInputType | true
    _avg?: RunPaymentAvgAggregateInputType
    _sum?: RunPaymentSumAggregateInputType
    _min?: RunPaymentMinAggregateInputType
    _max?: RunPaymentMaxAggregateInputType
  }

  export type RunPaymentGroupByOutputType = {
    id: string
    userId: string
    runId: string
    runEntryId: string | null
    amountUsd: Decimal
    lamports: bigint
    signature: string
    status: $Enums.TransactionStatus
    confirmationTimeStamp: Date | null
    createdAt: Date
    updatedAt: Date
    _count: RunPaymentCountAggregateOutputType | null
    _avg: RunPaymentAvgAggregateOutputType | null
    _sum: RunPaymentSumAggregateOutputType | null
    _min: RunPaymentMinAggregateOutputType | null
    _max: RunPaymentMaxAggregateOutputType | null
  }

  type GetRunPaymentGroupByPayload<T extends RunPaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RunPaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RunPaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RunPaymentGroupByOutputType[P]>
            : GetScalarType<T[P], RunPaymentGroupByOutputType[P]>
        }
      >
    >


  export type RunPaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    runId?: boolean
    runEntryId?: boolean
    amountUsd?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }, ExtArgs["result"]["runPayment"]>

  export type RunPaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    runId?: boolean
    runEntryId?: boolean
    amountUsd?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }, ExtArgs["result"]["runPayment"]>

  export type RunPaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    runId?: boolean
    runEntryId?: boolean
    amountUsd?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }, ExtArgs["result"]["runPayment"]>

  export type RunPaymentSelectScalar = {
    id?: boolean
    userId?: boolean
    runId?: boolean
    runEntryId?: boolean
    amountUsd?: boolean
    lamports?: boolean
    signature?: boolean
    status?: boolean
    confirmationTimeStamp?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RunPaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "runId" | "runEntryId" | "amountUsd" | "lamports" | "signature" | "status" | "confirmationTimeStamp" | "createdAt" | "updatedAt", ExtArgs["result"]["runPayment"]>
  export type RunPaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }
  export type RunPaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }
  export type RunPaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    run?: boolean | RunDefaultArgs<ExtArgs>
    runEntry?: boolean | RunPayment$runEntryArgs<ExtArgs>
  }

  export type $RunPaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RunPayment"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      run: Prisma.$RunPayload<ExtArgs>
      runEntry: Prisma.$RunEntryPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      runId: string
      runEntryId: string | null
      amountUsd: Prisma.Decimal
      lamports: bigint
      signature: string
      status: $Enums.TransactionStatus
      confirmationTimeStamp: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["runPayment"]>
    composites: {}
  }

  type RunPaymentGetPayload<S extends boolean | null | undefined | RunPaymentDefaultArgs> = $Result.GetResult<Prisma.$RunPaymentPayload, S>

  type RunPaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RunPaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RunPaymentCountAggregateInputType | true
    }

  export interface RunPaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RunPayment'], meta: { name: 'RunPayment' } }
    /**
     * Find zero or one RunPayment that matches the filter.
     * @param {RunPaymentFindUniqueArgs} args - Arguments to find a RunPayment
     * @example
     * // Get one RunPayment
     * const runPayment = await prisma.runPayment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RunPaymentFindUniqueArgs>(args: SelectSubset<T, RunPaymentFindUniqueArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RunPayment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RunPaymentFindUniqueOrThrowArgs} args - Arguments to find a RunPayment
     * @example
     * // Get one RunPayment
     * const runPayment = await prisma.runPayment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RunPaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, RunPaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunPayment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentFindFirstArgs} args - Arguments to find a RunPayment
     * @example
     * // Get one RunPayment
     * const runPayment = await prisma.runPayment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RunPaymentFindFirstArgs>(args?: SelectSubset<T, RunPaymentFindFirstArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RunPayment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentFindFirstOrThrowArgs} args - Arguments to find a RunPayment
     * @example
     * // Get one RunPayment
     * const runPayment = await prisma.runPayment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RunPaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, RunPaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RunPayments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RunPayments
     * const runPayments = await prisma.runPayment.findMany()
     * 
     * // Get first 10 RunPayments
     * const runPayments = await prisma.runPayment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const runPaymentWithIdOnly = await prisma.runPayment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RunPaymentFindManyArgs>(args?: SelectSubset<T, RunPaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RunPayment.
     * @param {RunPaymentCreateArgs} args - Arguments to create a RunPayment.
     * @example
     * // Create one RunPayment
     * const RunPayment = await prisma.runPayment.create({
     *   data: {
     *     // ... data to create a RunPayment
     *   }
     * })
     * 
     */
    create<T extends RunPaymentCreateArgs>(args: SelectSubset<T, RunPaymentCreateArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RunPayments.
     * @param {RunPaymentCreateManyArgs} args - Arguments to create many RunPayments.
     * @example
     * // Create many RunPayments
     * const runPayment = await prisma.runPayment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RunPaymentCreateManyArgs>(args?: SelectSubset<T, RunPaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RunPayments and returns the data saved in the database.
     * @param {RunPaymentCreateManyAndReturnArgs} args - Arguments to create many RunPayments.
     * @example
     * // Create many RunPayments
     * const runPayment = await prisma.runPayment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RunPayments and only return the `id`
     * const runPaymentWithIdOnly = await prisma.runPayment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RunPaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, RunPaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RunPayment.
     * @param {RunPaymentDeleteArgs} args - Arguments to delete one RunPayment.
     * @example
     * // Delete one RunPayment
     * const RunPayment = await prisma.runPayment.delete({
     *   where: {
     *     // ... filter to delete one RunPayment
     *   }
     * })
     * 
     */
    delete<T extends RunPaymentDeleteArgs>(args: SelectSubset<T, RunPaymentDeleteArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RunPayment.
     * @param {RunPaymentUpdateArgs} args - Arguments to update one RunPayment.
     * @example
     * // Update one RunPayment
     * const runPayment = await prisma.runPayment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RunPaymentUpdateArgs>(args: SelectSubset<T, RunPaymentUpdateArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RunPayments.
     * @param {RunPaymentDeleteManyArgs} args - Arguments to filter RunPayments to delete.
     * @example
     * // Delete a few RunPayments
     * const { count } = await prisma.runPayment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RunPaymentDeleteManyArgs>(args?: SelectSubset<T, RunPaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RunPayments
     * const runPayment = await prisma.runPayment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RunPaymentUpdateManyArgs>(args: SelectSubset<T, RunPaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RunPayments and returns the data updated in the database.
     * @param {RunPaymentUpdateManyAndReturnArgs} args - Arguments to update many RunPayments.
     * @example
     * // Update many RunPayments
     * const runPayment = await prisma.runPayment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RunPayments and only return the `id`
     * const runPaymentWithIdOnly = await prisma.runPayment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RunPaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, RunPaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RunPayment.
     * @param {RunPaymentUpsertArgs} args - Arguments to update or create a RunPayment.
     * @example
     * // Update or create a RunPayment
     * const runPayment = await prisma.runPayment.upsert({
     *   create: {
     *     // ... data to create a RunPayment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RunPayment we want to update
     *   }
     * })
     */
    upsert<T extends RunPaymentUpsertArgs>(args: SelectSubset<T, RunPaymentUpsertArgs<ExtArgs>>): Prisma__RunPaymentClient<$Result.GetResult<Prisma.$RunPaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RunPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentCountArgs} args - Arguments to filter RunPayments to count.
     * @example
     * // Count the number of RunPayments
     * const count = await prisma.runPayment.count({
     *   where: {
     *     // ... the filter for the RunPayments we want to count
     *   }
     * })
    **/
    count<T extends RunPaymentCountArgs>(
      args?: Subset<T, RunPaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RunPaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RunPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RunPaymentAggregateArgs>(args: Subset<T, RunPaymentAggregateArgs>): Prisma.PrismaPromise<GetRunPaymentAggregateType<T>>

    /**
     * Group by RunPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RunPaymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RunPaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RunPaymentGroupByArgs['orderBy'] }
        : { orderBy?: RunPaymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RunPaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRunPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RunPayment model
   */
  readonly fields: RunPaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RunPayment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RunPaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    run<T extends RunDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RunDefaultArgs<ExtArgs>>): Prisma__RunClient<$Result.GetResult<Prisma.$RunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    runEntry<T extends RunPayment$runEntryArgs<ExtArgs> = {}>(args?: Subset<T, RunPayment$runEntryArgs<ExtArgs>>): Prisma__RunEntryClient<$Result.GetResult<Prisma.$RunEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RunPayment model
   */
  interface RunPaymentFieldRefs {
    readonly id: FieldRef<"RunPayment", 'String'>
    readonly userId: FieldRef<"RunPayment", 'String'>
    readonly runId: FieldRef<"RunPayment", 'String'>
    readonly runEntryId: FieldRef<"RunPayment", 'String'>
    readonly amountUsd: FieldRef<"RunPayment", 'Decimal'>
    readonly lamports: FieldRef<"RunPayment", 'BigInt'>
    readonly signature: FieldRef<"RunPayment", 'String'>
    readonly status: FieldRef<"RunPayment", 'TransactionStatus'>
    readonly confirmationTimeStamp: FieldRef<"RunPayment", 'DateTime'>
    readonly createdAt: FieldRef<"RunPayment", 'DateTime'>
    readonly updatedAt: FieldRef<"RunPayment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RunPayment findUnique
   */
  export type RunPaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter, which RunPayment to fetch.
     */
    where: RunPaymentWhereUniqueInput
  }

  /**
   * RunPayment findUniqueOrThrow
   */
  export type RunPaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter, which RunPayment to fetch.
     */
    where: RunPaymentWhereUniqueInput
  }

  /**
   * RunPayment findFirst
   */
  export type RunPaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter, which RunPayment to fetch.
     */
    where?: RunPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPayments to fetch.
     */
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunPayments.
     */
    cursor?: RunPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunPayments.
     */
    distinct?: RunPaymentScalarFieldEnum | RunPaymentScalarFieldEnum[]
  }

  /**
   * RunPayment findFirstOrThrow
   */
  export type RunPaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter, which RunPayment to fetch.
     */
    where?: RunPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPayments to fetch.
     */
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RunPayments.
     */
    cursor?: RunPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RunPayments.
     */
    distinct?: RunPaymentScalarFieldEnum | RunPaymentScalarFieldEnum[]
  }

  /**
   * RunPayment findMany
   */
  export type RunPaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter, which RunPayments to fetch.
     */
    where?: RunPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RunPayments to fetch.
     */
    orderBy?: RunPaymentOrderByWithRelationInput | RunPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RunPayments.
     */
    cursor?: RunPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RunPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RunPayments.
     */
    skip?: number
    distinct?: RunPaymentScalarFieldEnum | RunPaymentScalarFieldEnum[]
  }

  /**
   * RunPayment create
   */
  export type RunPaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a RunPayment.
     */
    data: XOR<RunPaymentCreateInput, RunPaymentUncheckedCreateInput>
  }

  /**
   * RunPayment createMany
   */
  export type RunPaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RunPayments.
     */
    data: RunPaymentCreateManyInput | RunPaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RunPayment createManyAndReturn
   */
  export type RunPaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * The data used to create many RunPayments.
     */
    data: RunPaymentCreateManyInput | RunPaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunPayment update
   */
  export type RunPaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a RunPayment.
     */
    data: XOR<RunPaymentUpdateInput, RunPaymentUncheckedUpdateInput>
    /**
     * Choose, which RunPayment to update.
     */
    where: RunPaymentWhereUniqueInput
  }

  /**
   * RunPayment updateMany
   */
  export type RunPaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RunPayments.
     */
    data: XOR<RunPaymentUpdateManyMutationInput, RunPaymentUncheckedUpdateManyInput>
    /**
     * Filter which RunPayments to update
     */
    where?: RunPaymentWhereInput
    /**
     * Limit how many RunPayments to update.
     */
    limit?: number
  }

  /**
   * RunPayment updateManyAndReturn
   */
  export type RunPaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * The data used to update RunPayments.
     */
    data: XOR<RunPaymentUpdateManyMutationInput, RunPaymentUncheckedUpdateManyInput>
    /**
     * Filter which RunPayments to update
     */
    where?: RunPaymentWhereInput
    /**
     * Limit how many RunPayments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RunPayment upsert
   */
  export type RunPaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the RunPayment to update in case it exists.
     */
    where: RunPaymentWhereUniqueInput
    /**
     * In case the RunPayment found by the `where` argument doesn't exist, create a new RunPayment with this data.
     */
    create: XOR<RunPaymentCreateInput, RunPaymentUncheckedCreateInput>
    /**
     * In case the RunPayment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RunPaymentUpdateInput, RunPaymentUncheckedUpdateInput>
  }

  /**
   * RunPayment delete
   */
  export type RunPaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
    /**
     * Filter which RunPayment to delete.
     */
    where: RunPaymentWhereUniqueInput
  }

  /**
   * RunPayment deleteMany
   */
  export type RunPaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RunPayments to delete
     */
    where?: RunPaymentWhereInput
    /**
     * Limit how many RunPayments to delete.
     */
    limit?: number
  }

  /**
   * RunPayment.runEntry
   */
  export type RunPayment$runEntryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunEntry
     */
    select?: RunEntrySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunEntry
     */
    omit?: RunEntryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunEntryInclude<ExtArgs> | null
    where?: RunEntryWhereInput
  }

  /**
   * RunPayment without action
   */
  export type RunPaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RunPayment
     */
    select?: RunPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RunPayment
     */
    omit?: RunPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RunPaymentInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    privyId: 'privyId',
    walletAddress: 'walletAddress',
    userName: 'userName',
    email: 'email',
    avatarUrl: 'avatarUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const TeamScalarFieldEnum: {
    id: 'id',
    name: 'name',
    userId: 'userId',
    coinGeckoIds: 'coinGeckoIds',
    format: 'format',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TeamScalarFieldEnum = (typeof TeamScalarFieldEnum)[keyof typeof TeamScalarFieldEnum]


  export const TeamPickScalarFieldEnum: {
    id: 'id',
    teamId: 'teamId',
    coinGeckoId: 'coinGeckoId',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type TeamPickScalarFieldEnum = (typeof TeamPickScalarFieldEnum)[keyof typeof TeamPickScalarFieldEnum]


  export const ContestScalarFieldEnum: {
    id: 'id',
    name: 'name',
    onChainAddress: 'onChainAddress',
    format: 'format',
    size: 'size',
    entryFee: 'entryFee',
    prizePool: 'prizePool',
    startTime: 'startTime',
    endTime: 'endTime',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContestScalarFieldEnum = (typeof ContestScalarFieldEnum)[keyof typeof ContestScalarFieldEnum]


  export const ContestTokenScalarFieldEnum: {
    id: 'id',
    coinGeckoId: 'coinGeckoId',
    contestId: 'contestId',
    startPrice: 'startPrice',
    endPrice: 'endPrice',
    startPriceCapturedAt: 'startPriceCapturedAt',
    endPriceCapturedAt: 'endPriceCapturedAt',
    points: 'points'
  };

  export type ContestTokenScalarFieldEnum = (typeof ContestTokenScalarFieldEnum)[keyof typeof ContestTokenScalarFieldEnum]


  export const ContestEntryScalarFieldEnum: {
    id: 'id',
    teamId: 'teamId',
    contestId: 'contestId',
    totalPoints: 'totalPoints',
    joinedAt: 'joinedAt',
    updatedAt: 'updatedAt'
  };

  export type ContestEntryScalarFieldEnum = (typeof ContestEntryScalarFieldEnum)[keyof typeof ContestEntryScalarFieldEnum]


  export const TransactionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    teamId: 'teamId',
    lamports: 'lamports',
    signature: 'signature',
    status: 'status',
    confirmationTimeStamp: 'confirmationTimeStamp',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionScalarFieldEnum = (typeof TransactionScalarFieldEnum)[keyof typeof TransactionScalarFieldEnum]


  export const RunScalarFieldEnum: {
    id: 'id',
    format: 'format',
    entryFeeUsd: 'entryFeeUsd',
    theme: 'theme',
    name: 'name',
    slotKey: 'slotKey',
    draftOpensAt: 'draftOpensAt',
    startsAt: 'startsAt',
    endsAt: 'endsAt',
    tickSeconds: 'tickSeconds',
    maxPlayers: 'maxPlayers',
    heatBudget: 'heatBudget',
    dataSource: 'dataSource',
    createdById: 'createdById',
    botsFilledAt: 'botsFilledAt',
    settledAt: 'settledAt',
    finalState: 'finalState',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RunScalarFieldEnum = (typeof RunScalarFieldEnum)[keyof typeof RunScalarFieldEnum]


  export const RunTokenScalarFieldEnum: {
    id: 'id',
    runId: 'runId',
    tokenAddress: 'tokenAddress',
    poolAddress: 'poolAddress',
    symbol: 'symbol',
    name: 'name',
    imageUrl: 'imageUrl',
    coinGeckoId: 'coinGeckoId',
    dex: 'dex',
    source: 'source',
    heat: 'heat',
    priceUsd: 'priceUsd',
    liquidityUsd: 'liquidityUsd',
    fdvUsd: 'fdvUsd',
    volume24hUsd: 'volume24hUsd',
    change1hPct: 'change1hPct',
    change24hPct: 'change24hPct',
    uniqueTraders1h: 'uniqueTraders1h',
    poolCreatedAt: 'poolCreatedAt'
  };

  export type RunTokenScalarFieldEnum = (typeof RunTokenScalarFieldEnum)[keyof typeof RunTokenScalarFieldEnum]


  export const RunEntryScalarFieldEnum: {
    id: 'id',
    runId: 'runId',
    userId: 'userId',
    isBot: 'isBot',
    displayName: 'displayName',
    finalScore: 'finalScore',
    finalRank: 'finalRank',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RunEntryScalarFieldEnum = (typeof RunEntryScalarFieldEnum)[keyof typeof RunEntryScalarFieldEnum]


  export const RunPickScalarFieldEnum: {
    id: 'id',
    entryId: 'entryId',
    runTokenId: 'runTokenId',
    role: 'role',
    slot: 'slot',
    fromTick: 'fromTick',
    toTick: 'toTick',
    endReason: 'endReason'
  };

  export type RunPickScalarFieldEnum = (typeof RunPickScalarFieldEnum)[keyof typeof RunPickScalarFieldEnum]


  export const RunPaymentScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    runId: 'runId',
    runEntryId: 'runEntryId',
    amountUsd: 'amountUsd',
    lamports: 'lamports',
    signature: 'signature',
    status: 'status',
    confirmationTimeStamp: 'confirmationTimeStamp',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RunPaymentScalarFieldEnum = (typeof RunPaymentScalarFieldEnum)[keyof typeof RunPaymentScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'ContestFormat'
   */
  export type EnumContestFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestFormat'>
    


  /**
   * Reference to a field of type 'ContestFormat[]'
   */
  export type ListEnumContestFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestFormat[]'>
    


  /**
   * Reference to a field of type 'TeamRole'
   */
  export type EnumTeamRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TeamRole'>
    


  /**
   * Reference to a field of type 'TeamRole[]'
   */
  export type ListEnumTeamRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TeamRole[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'ContestStatus'
   */
  export type EnumContestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestStatus'>
    


  /**
   * Reference to a field of type 'ContestStatus[]'
   */
  export type ListEnumContestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'TransactionStatus'
   */
  export type EnumTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionStatus'>
    


  /**
   * Reference to a field of type 'TransactionStatus[]'
   */
  export type ListEnumTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionStatus[]'>
    


  /**
   * Reference to a field of type 'RunFormat'
   */
  export type EnumRunFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunFormat'>
    


  /**
   * Reference to a field of type 'RunFormat[]'
   */
  export type ListEnumRunFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunFormat[]'>
    


  /**
   * Reference to a field of type 'RunTheme'
   */
  export type EnumRunThemeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunTheme'>
    


  /**
   * Reference to a field of type 'RunTheme[]'
   */
  export type ListEnumRunThemeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunTheme[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'RunTokenSource'
   */
  export type EnumRunTokenSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunTokenSource'>
    


  /**
   * Reference to a field of type 'RunTokenSource[]'
   */
  export type ListEnumRunTokenSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunTokenSource[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'RunPickRole'
   */
  export type EnumRunPickRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunPickRole'>
    


  /**
   * Reference to a field of type 'RunPickRole[]'
   */
  export type ListEnumRunPickRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunPickRole[]'>
    


  /**
   * Reference to a field of type 'RunPickEnd'
   */
  export type EnumRunPickEndFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunPickEnd'>
    


  /**
   * Reference to a field of type 'RunPickEnd[]'
   */
  export type ListEnumRunPickEndFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunPickEnd[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    privyId?: StringFilter<"User"> | string
    walletAddress?: StringFilter<"User"> | string
    userName?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    teams?: TeamListRelationFilter
    transactions?: TransactionListRelationFilter
    runEntries?: RunEntryListRelationFilter
    runPayments?: RunPaymentListRelationFilter
    createdRuns?: RunListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    privyId?: SortOrder
    walletAddress?: SortOrder
    userName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    teams?: TeamOrderByRelationAggregateInput
    transactions?: TransactionOrderByRelationAggregateInput
    runEntries?: RunEntryOrderByRelationAggregateInput
    runPayments?: RunPaymentOrderByRelationAggregateInput
    createdRuns?: RunOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    privyId?: string
    walletAddress?: string
    userName?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    teams?: TeamListRelationFilter
    transactions?: TransactionListRelationFilter
    runEntries?: RunEntryListRelationFilter
    runPayments?: RunPaymentListRelationFilter
    createdRuns?: RunListRelationFilter
  }, "id" | "privyId" | "walletAddress" | "userName" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    privyId?: SortOrder
    walletAddress?: SortOrder
    userName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    privyId?: StringWithAggregatesFilter<"User"> | string
    walletAddress?: StringWithAggregatesFilter<"User"> | string
    userName?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type TeamWhereInput = {
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    id?: StringFilter<"Team"> | string
    name?: StringFilter<"Team"> | string
    userId?: StringFilter<"Team"> | string
    coinGeckoIds?: StringNullableListFilter<"Team">
    format?: EnumContestFormatFilter<"Team"> | $Enums.ContestFormat
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
    contestEntries?: ContestEntryListRelationFilter
    picks?: TeamPickListRelationFilter
  }

  export type TeamOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    coinGeckoIds?: SortOrder
    format?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    transaction?: TransactionOrderByWithRelationInput
    contestEntries?: ContestEntryOrderByRelationAggregateInput
    picks?: TeamPickOrderByRelationAggregateInput
  }

  export type TeamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    name?: StringFilter<"Team"> | string
    userId?: StringFilter<"Team"> | string
    coinGeckoIds?: StringNullableListFilter<"Team">
    format?: EnumContestFormatFilter<"Team"> | $Enums.ContestFormat
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
    contestEntries?: ContestEntryListRelationFilter
    picks?: TeamPickListRelationFilter
  }, "id">

  export type TeamOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    coinGeckoIds?: SortOrder
    format?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TeamCountOrderByAggregateInput
    _max?: TeamMaxOrderByAggregateInput
    _min?: TeamMinOrderByAggregateInput
  }

  export type TeamScalarWhereWithAggregatesInput = {
    AND?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    OR?: TeamScalarWhereWithAggregatesInput[]
    NOT?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Team"> | string
    name?: StringWithAggregatesFilter<"Team"> | string
    userId?: StringWithAggregatesFilter<"Team"> | string
    coinGeckoIds?: StringNullableListFilter<"Team">
    format?: EnumContestFormatWithAggregatesFilter<"Team"> | $Enums.ContestFormat
    createdAt?: DateTimeWithAggregatesFilter<"Team"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Team"> | Date | string
  }

  export type TeamPickWhereInput = {
    AND?: TeamPickWhereInput | TeamPickWhereInput[]
    OR?: TeamPickWhereInput[]
    NOT?: TeamPickWhereInput | TeamPickWhereInput[]
    id?: StringFilter<"TeamPick"> | string
    teamId?: StringFilter<"TeamPick"> | string
    coinGeckoId?: StringFilter<"TeamPick"> | string
    role?: EnumTeamRoleFilter<"TeamPick"> | $Enums.TeamRole
    createdAt?: DateTimeFilter<"TeamPick"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
  }

  export type TeamPickOrderByWithRelationInput = {
    id?: SortOrder
    teamId?: SortOrder
    coinGeckoId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    team?: TeamOrderByWithRelationInput
  }

  export type TeamPickWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    teamId_role?: TeamPickTeamIdRoleCompoundUniqueInput
    teamId_coinGeckoId?: TeamPickTeamIdCoinGeckoIdCompoundUniqueInput
    AND?: TeamPickWhereInput | TeamPickWhereInput[]
    OR?: TeamPickWhereInput[]
    NOT?: TeamPickWhereInput | TeamPickWhereInput[]
    teamId?: StringFilter<"TeamPick"> | string
    coinGeckoId?: StringFilter<"TeamPick"> | string
    role?: EnumTeamRoleFilter<"TeamPick"> | $Enums.TeamRole
    createdAt?: DateTimeFilter<"TeamPick"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
  }, "id" | "teamId_role" | "teamId_coinGeckoId">

  export type TeamPickOrderByWithAggregationInput = {
    id?: SortOrder
    teamId?: SortOrder
    coinGeckoId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: TeamPickCountOrderByAggregateInput
    _max?: TeamPickMaxOrderByAggregateInput
    _min?: TeamPickMinOrderByAggregateInput
  }

  export type TeamPickScalarWhereWithAggregatesInput = {
    AND?: TeamPickScalarWhereWithAggregatesInput | TeamPickScalarWhereWithAggregatesInput[]
    OR?: TeamPickScalarWhereWithAggregatesInput[]
    NOT?: TeamPickScalarWhereWithAggregatesInput | TeamPickScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TeamPick"> | string
    teamId?: StringWithAggregatesFilter<"TeamPick"> | string
    coinGeckoId?: StringWithAggregatesFilter<"TeamPick"> | string
    role?: EnumTeamRoleWithAggregatesFilter<"TeamPick"> | $Enums.TeamRole
    createdAt?: DateTimeWithAggregatesFilter<"TeamPick"> | Date | string
  }

  export type ContestWhereInput = {
    AND?: ContestWhereInput | ContestWhereInput[]
    OR?: ContestWhereInput[]
    NOT?: ContestWhereInput | ContestWhereInput[]
    id?: StringFilter<"Contest"> | string
    name?: StringFilter<"Contest"> | string
    onChainAddress?: StringFilter<"Contest"> | string
    format?: EnumContestFormatFilter<"Contest"> | $Enums.ContestFormat
    size?: IntFilter<"Contest"> | number
    entryFee?: BigIntFilter<"Contest"> | bigint | number
    prizePool?: BigIntFilter<"Contest"> | bigint | number
    startTime?: DateTimeFilter<"Contest"> | Date | string
    endTime?: DateTimeFilter<"Contest"> | Date | string
    status?: EnumContestStatusFilter<"Contest"> | $Enums.ContestStatus
    createdAt?: DateTimeFilter<"Contest"> | Date | string
    updatedAt?: DateTimeFilter<"Contest"> | Date | string
    contestTokens?: ContestTokenListRelationFilter
    contestEntries?: ContestEntryListRelationFilter
  }

  export type ContestOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contestTokens?: ContestTokenOrderByRelationAggregateInput
    contestEntries?: ContestEntryOrderByRelationAggregateInput
  }

  export type ContestWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    onChainAddress?: string
    AND?: ContestWhereInput | ContestWhereInput[]
    OR?: ContestWhereInput[]
    NOT?: ContestWhereInput | ContestWhereInput[]
    name?: StringFilter<"Contest"> | string
    format?: EnumContestFormatFilter<"Contest"> | $Enums.ContestFormat
    size?: IntFilter<"Contest"> | number
    entryFee?: BigIntFilter<"Contest"> | bigint | number
    prizePool?: BigIntFilter<"Contest"> | bigint | number
    startTime?: DateTimeFilter<"Contest"> | Date | string
    endTime?: DateTimeFilter<"Contest"> | Date | string
    status?: EnumContestStatusFilter<"Contest"> | $Enums.ContestStatus
    createdAt?: DateTimeFilter<"Contest"> | Date | string
    updatedAt?: DateTimeFilter<"Contest"> | Date | string
    contestTokens?: ContestTokenListRelationFilter
    contestEntries?: ContestEntryListRelationFilter
  }, "id" | "onChainAddress">

  export type ContestOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ContestCountOrderByAggregateInput
    _avg?: ContestAvgOrderByAggregateInput
    _max?: ContestMaxOrderByAggregateInput
    _min?: ContestMinOrderByAggregateInput
    _sum?: ContestSumOrderByAggregateInput
  }

  export type ContestScalarWhereWithAggregatesInput = {
    AND?: ContestScalarWhereWithAggregatesInput | ContestScalarWhereWithAggregatesInput[]
    OR?: ContestScalarWhereWithAggregatesInput[]
    NOT?: ContestScalarWhereWithAggregatesInput | ContestScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Contest"> | string
    name?: StringWithAggregatesFilter<"Contest"> | string
    onChainAddress?: StringWithAggregatesFilter<"Contest"> | string
    format?: EnumContestFormatWithAggregatesFilter<"Contest"> | $Enums.ContestFormat
    size?: IntWithAggregatesFilter<"Contest"> | number
    entryFee?: BigIntWithAggregatesFilter<"Contest"> | bigint | number
    prizePool?: BigIntWithAggregatesFilter<"Contest"> | bigint | number
    startTime?: DateTimeWithAggregatesFilter<"Contest"> | Date | string
    endTime?: DateTimeWithAggregatesFilter<"Contest"> | Date | string
    status?: EnumContestStatusWithAggregatesFilter<"Contest"> | $Enums.ContestStatus
    createdAt?: DateTimeWithAggregatesFilter<"Contest"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Contest"> | Date | string
  }

  export type ContestTokenWhereInput = {
    AND?: ContestTokenWhereInput | ContestTokenWhereInput[]
    OR?: ContestTokenWhereInput[]
    NOT?: ContestTokenWhereInput | ContestTokenWhereInput[]
    id?: StringFilter<"ContestToken"> | string
    coinGeckoId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
    startPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    endPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    endPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    points?: IntFilter<"ContestToken"> | number
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }

  export type ContestTokenOrderByWithRelationInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    contestId?: SortOrder
    startPrice?: SortOrderInput | SortOrder
    endPrice?: SortOrderInput | SortOrder
    startPriceCapturedAt?: SortOrderInput | SortOrder
    endPriceCapturedAt?: SortOrderInput | SortOrder
    points?: SortOrder
    contest?: ContestOrderByWithRelationInput
  }

  export type ContestTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    contestId_coinGeckoId?: ContestTokenContestIdCoinGeckoIdCompoundUniqueInput
    AND?: ContestTokenWhereInput | ContestTokenWhereInput[]
    OR?: ContestTokenWhereInput[]
    NOT?: ContestTokenWhereInput | ContestTokenWhereInput[]
    coinGeckoId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
    startPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    endPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    endPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    points?: IntFilter<"ContestToken"> | number
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }, "id" | "contestId_coinGeckoId">

  export type ContestTokenOrderByWithAggregationInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    contestId?: SortOrder
    startPrice?: SortOrderInput | SortOrder
    endPrice?: SortOrderInput | SortOrder
    startPriceCapturedAt?: SortOrderInput | SortOrder
    endPriceCapturedAt?: SortOrderInput | SortOrder
    points?: SortOrder
    _count?: ContestTokenCountOrderByAggregateInput
    _avg?: ContestTokenAvgOrderByAggregateInput
    _max?: ContestTokenMaxOrderByAggregateInput
    _min?: ContestTokenMinOrderByAggregateInput
    _sum?: ContestTokenSumOrderByAggregateInput
  }

  export type ContestTokenScalarWhereWithAggregatesInput = {
    AND?: ContestTokenScalarWhereWithAggregatesInput | ContestTokenScalarWhereWithAggregatesInput[]
    OR?: ContestTokenScalarWhereWithAggregatesInput[]
    NOT?: ContestTokenScalarWhereWithAggregatesInput | ContestTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ContestToken"> | string
    coinGeckoId?: StringWithAggregatesFilter<"ContestToken"> | string
    contestId?: StringWithAggregatesFilter<"ContestToken"> | string
    startPrice?: DecimalNullableWithAggregatesFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    endPrice?: DecimalNullableWithAggregatesFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: DateTimeNullableWithAggregatesFilter<"ContestToken"> | Date | string | null
    endPriceCapturedAt?: DateTimeNullableWithAggregatesFilter<"ContestToken"> | Date | string | null
    points?: IntWithAggregatesFilter<"ContestToken"> | number
  }

  export type ContestEntryWhereInput = {
    AND?: ContestEntryWhereInput | ContestEntryWhereInput[]
    OR?: ContestEntryWhereInput[]
    NOT?: ContestEntryWhereInput | ContestEntryWhereInput[]
    id?: StringFilter<"ContestEntry"> | string
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }

  export type ContestEntryOrderByWithRelationInput = {
    id?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    team?: TeamOrderByWithRelationInput
    contest?: ContestOrderByWithRelationInput
  }

  export type ContestEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    teamId_contestId?: ContestEntryTeamIdContestIdCompoundUniqueInput
    AND?: ContestEntryWhereInput | ContestEntryWhereInput[]
    OR?: ContestEntryWhereInput[]
    NOT?: ContestEntryWhereInput | ContestEntryWhereInput[]
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }, "id" | "teamId_contestId">

  export type ContestEntryOrderByWithAggregationInput = {
    id?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ContestEntryCountOrderByAggregateInput
    _avg?: ContestEntryAvgOrderByAggregateInput
    _max?: ContestEntryMaxOrderByAggregateInput
    _min?: ContestEntryMinOrderByAggregateInput
    _sum?: ContestEntrySumOrderByAggregateInput
  }

  export type ContestEntryScalarWhereWithAggregatesInput = {
    AND?: ContestEntryScalarWhereWithAggregatesInput | ContestEntryScalarWhereWithAggregatesInput[]
    OR?: ContestEntryScalarWhereWithAggregatesInput[]
    NOT?: ContestEntryScalarWhereWithAggregatesInput | ContestEntryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ContestEntry"> | string
    teamId?: StringWithAggregatesFilter<"ContestEntry"> | string
    contestId?: StringWithAggregatesFilter<"ContestEntry"> | string
    totalPoints?: IntWithAggregatesFilter<"ContestEntry"> | number
    joinedAt?: DateTimeWithAggregatesFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ContestEntry"> | Date | string
  }

  export type TransactionWhereInput = {
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    id?: StringFilter<"Transaction"> | string
    userId?: StringFilter<"Transaction"> | string
    teamId?: StringFilter<"Transaction"> | string
    lamports?: BigIntFilter<"Transaction"> | bigint | number
    signature?: StringFilter<"Transaction"> | string
    status?: EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
  }

  export type TransactionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    team?: TeamOrderByWithRelationInput
  }

  export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    teamId?: string
    signature?: string
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    userId?: StringFilter<"Transaction"> | string
    lamports?: BigIntFilter<"Transaction"> | bigint | number
    status?: EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
  }, "id" | "teamId" | "signature">

  export type TransactionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionCountOrderByAggregateInput
    _avg?: TransactionAvgOrderByAggregateInput
    _max?: TransactionMaxOrderByAggregateInput
    _min?: TransactionMinOrderByAggregateInput
    _sum?: TransactionSumOrderByAggregateInput
  }

  export type TransactionScalarWhereWithAggregatesInput = {
    AND?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    OR?: TransactionScalarWhereWithAggregatesInput[]
    NOT?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Transaction"> | string
    userId?: StringWithAggregatesFilter<"Transaction"> | string
    teamId?: StringWithAggregatesFilter<"Transaction"> | string
    lamports?: BigIntWithAggregatesFilter<"Transaction"> | bigint | number
    signature?: StringWithAggregatesFilter<"Transaction"> | string
    status?: EnumTransactionStatusWithAggregatesFilter<"Transaction"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableWithAggregatesFilter<"Transaction"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
  }

  export type RunWhereInput = {
    AND?: RunWhereInput | RunWhereInput[]
    OR?: RunWhereInput[]
    NOT?: RunWhereInput | RunWhereInput[]
    id?: StringFilter<"Run"> | string
    format?: EnumRunFormatFilter<"Run"> | $Enums.RunFormat
    entryFeeUsd?: DecimalFilter<"Run"> | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFilter<"Run"> | $Enums.RunTheme
    name?: StringFilter<"Run"> | string
    slotKey?: StringNullableFilter<"Run"> | string | null
    draftOpensAt?: DateTimeFilter<"Run"> | Date | string
    startsAt?: DateTimeFilter<"Run"> | Date | string
    endsAt?: DateTimeFilter<"Run"> | Date | string
    tickSeconds?: IntFilter<"Run"> | number
    maxPlayers?: IntFilter<"Run"> | number
    heatBudget?: IntFilter<"Run"> | number
    dataSource?: StringFilter<"Run"> | string
    createdById?: StringNullableFilter<"Run"> | string | null
    botsFilledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    settledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    finalState?: JsonNullableFilter<"Run">
    createdAt?: DateTimeFilter<"Run"> | Date | string
    updatedAt?: DateTimeFilter<"Run"> | Date | string
    createdBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    payments?: RunPaymentListRelationFilter
    tokens?: RunTokenListRelationFilter
    entries?: RunEntryListRelationFilter
  }

  export type RunOrderByWithRelationInput = {
    id?: SortOrder
    format?: SortOrder
    entryFeeUsd?: SortOrder
    theme?: SortOrder
    name?: SortOrder
    slotKey?: SortOrderInput | SortOrder
    draftOpensAt?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
    dataSource?: SortOrder
    createdById?: SortOrderInput | SortOrder
    botsFilledAt?: SortOrderInput | SortOrder
    settledAt?: SortOrderInput | SortOrder
    finalState?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: UserOrderByWithRelationInput
    payments?: RunPaymentOrderByRelationAggregateInput
    tokens?: RunTokenOrderByRelationAggregateInput
    entries?: RunEntryOrderByRelationAggregateInput
  }

  export type RunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slotKey?: string
    AND?: RunWhereInput | RunWhereInput[]
    OR?: RunWhereInput[]
    NOT?: RunWhereInput | RunWhereInput[]
    format?: EnumRunFormatFilter<"Run"> | $Enums.RunFormat
    entryFeeUsd?: DecimalFilter<"Run"> | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFilter<"Run"> | $Enums.RunTheme
    name?: StringFilter<"Run"> | string
    draftOpensAt?: DateTimeFilter<"Run"> | Date | string
    startsAt?: DateTimeFilter<"Run"> | Date | string
    endsAt?: DateTimeFilter<"Run"> | Date | string
    tickSeconds?: IntFilter<"Run"> | number
    maxPlayers?: IntFilter<"Run"> | number
    heatBudget?: IntFilter<"Run"> | number
    dataSource?: StringFilter<"Run"> | string
    createdById?: StringNullableFilter<"Run"> | string | null
    botsFilledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    settledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    finalState?: JsonNullableFilter<"Run">
    createdAt?: DateTimeFilter<"Run"> | Date | string
    updatedAt?: DateTimeFilter<"Run"> | Date | string
    createdBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    payments?: RunPaymentListRelationFilter
    tokens?: RunTokenListRelationFilter
    entries?: RunEntryListRelationFilter
  }, "id" | "slotKey">

  export type RunOrderByWithAggregationInput = {
    id?: SortOrder
    format?: SortOrder
    entryFeeUsd?: SortOrder
    theme?: SortOrder
    name?: SortOrder
    slotKey?: SortOrderInput | SortOrder
    draftOpensAt?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
    dataSource?: SortOrder
    createdById?: SortOrderInput | SortOrder
    botsFilledAt?: SortOrderInput | SortOrder
    settledAt?: SortOrderInput | SortOrder
    finalState?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RunCountOrderByAggregateInput
    _avg?: RunAvgOrderByAggregateInput
    _max?: RunMaxOrderByAggregateInput
    _min?: RunMinOrderByAggregateInput
    _sum?: RunSumOrderByAggregateInput
  }

  export type RunScalarWhereWithAggregatesInput = {
    AND?: RunScalarWhereWithAggregatesInput | RunScalarWhereWithAggregatesInput[]
    OR?: RunScalarWhereWithAggregatesInput[]
    NOT?: RunScalarWhereWithAggregatesInput | RunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Run"> | string
    format?: EnumRunFormatWithAggregatesFilter<"Run"> | $Enums.RunFormat
    entryFeeUsd?: DecimalWithAggregatesFilter<"Run"> | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeWithAggregatesFilter<"Run"> | $Enums.RunTheme
    name?: StringWithAggregatesFilter<"Run"> | string
    slotKey?: StringNullableWithAggregatesFilter<"Run"> | string | null
    draftOpensAt?: DateTimeWithAggregatesFilter<"Run"> | Date | string
    startsAt?: DateTimeWithAggregatesFilter<"Run"> | Date | string
    endsAt?: DateTimeWithAggregatesFilter<"Run"> | Date | string
    tickSeconds?: IntWithAggregatesFilter<"Run"> | number
    maxPlayers?: IntWithAggregatesFilter<"Run"> | number
    heatBudget?: IntWithAggregatesFilter<"Run"> | number
    dataSource?: StringWithAggregatesFilter<"Run"> | string
    createdById?: StringNullableWithAggregatesFilter<"Run"> | string | null
    botsFilledAt?: DateTimeNullableWithAggregatesFilter<"Run"> | Date | string | null
    settledAt?: DateTimeNullableWithAggregatesFilter<"Run"> | Date | string | null
    finalState?: JsonNullableWithAggregatesFilter<"Run">
    createdAt?: DateTimeWithAggregatesFilter<"Run"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Run"> | Date | string
  }

  export type RunTokenWhereInput = {
    AND?: RunTokenWhereInput | RunTokenWhereInput[]
    OR?: RunTokenWhereInput[]
    NOT?: RunTokenWhereInput | RunTokenWhereInput[]
    id?: StringFilter<"RunToken"> | string
    runId?: StringFilter<"RunToken"> | string
    tokenAddress?: StringFilter<"RunToken"> | string
    poolAddress?: StringFilter<"RunToken"> | string
    symbol?: StringFilter<"RunToken"> | string
    name?: StringFilter<"RunToken"> | string
    imageUrl?: StringNullableFilter<"RunToken"> | string | null
    coinGeckoId?: StringNullableFilter<"RunToken"> | string | null
    dex?: StringNullableFilter<"RunToken"> | string | null
    source?: EnumRunTokenSourceFilter<"RunToken"> | $Enums.RunTokenSource
    heat?: IntFilter<"RunToken"> | number
    priceUsd?: FloatFilter<"RunToken"> | number
    liquidityUsd?: FloatFilter<"RunToken"> | number
    fdvUsd?: FloatNullableFilter<"RunToken"> | number | null
    volume24hUsd?: FloatFilter<"RunToken"> | number
    change1hPct?: FloatFilter<"RunToken"> | number
    change24hPct?: FloatFilter<"RunToken"> | number
    uniqueTraders1h?: IntFilter<"RunToken"> | number
    poolCreatedAt?: DateTimeFilter<"RunToken"> | Date | string
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    picks?: RunPickListRelationFilter
  }

  export type RunTokenOrderByWithRelationInput = {
    id?: SortOrder
    runId?: SortOrder
    tokenAddress?: SortOrder
    poolAddress?: SortOrder
    symbol?: SortOrder
    name?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    coinGeckoId?: SortOrderInput | SortOrder
    dex?: SortOrderInput | SortOrder
    source?: SortOrder
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrderInput | SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
    poolCreatedAt?: SortOrder
    run?: RunOrderByWithRelationInput
    picks?: RunPickOrderByRelationAggregateInput
  }

  export type RunTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    runId_tokenAddress?: RunTokenRunIdTokenAddressCompoundUniqueInput
    AND?: RunTokenWhereInput | RunTokenWhereInput[]
    OR?: RunTokenWhereInput[]
    NOT?: RunTokenWhereInput | RunTokenWhereInput[]
    runId?: StringFilter<"RunToken"> | string
    tokenAddress?: StringFilter<"RunToken"> | string
    poolAddress?: StringFilter<"RunToken"> | string
    symbol?: StringFilter<"RunToken"> | string
    name?: StringFilter<"RunToken"> | string
    imageUrl?: StringNullableFilter<"RunToken"> | string | null
    coinGeckoId?: StringNullableFilter<"RunToken"> | string | null
    dex?: StringNullableFilter<"RunToken"> | string | null
    source?: EnumRunTokenSourceFilter<"RunToken"> | $Enums.RunTokenSource
    heat?: IntFilter<"RunToken"> | number
    priceUsd?: FloatFilter<"RunToken"> | number
    liquidityUsd?: FloatFilter<"RunToken"> | number
    fdvUsd?: FloatNullableFilter<"RunToken"> | number | null
    volume24hUsd?: FloatFilter<"RunToken"> | number
    change1hPct?: FloatFilter<"RunToken"> | number
    change24hPct?: FloatFilter<"RunToken"> | number
    uniqueTraders1h?: IntFilter<"RunToken"> | number
    poolCreatedAt?: DateTimeFilter<"RunToken"> | Date | string
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    picks?: RunPickListRelationFilter
  }, "id" | "runId_tokenAddress">

  export type RunTokenOrderByWithAggregationInput = {
    id?: SortOrder
    runId?: SortOrder
    tokenAddress?: SortOrder
    poolAddress?: SortOrder
    symbol?: SortOrder
    name?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    coinGeckoId?: SortOrderInput | SortOrder
    dex?: SortOrderInput | SortOrder
    source?: SortOrder
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrderInput | SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
    poolCreatedAt?: SortOrder
    _count?: RunTokenCountOrderByAggregateInput
    _avg?: RunTokenAvgOrderByAggregateInput
    _max?: RunTokenMaxOrderByAggregateInput
    _min?: RunTokenMinOrderByAggregateInput
    _sum?: RunTokenSumOrderByAggregateInput
  }

  export type RunTokenScalarWhereWithAggregatesInput = {
    AND?: RunTokenScalarWhereWithAggregatesInput | RunTokenScalarWhereWithAggregatesInput[]
    OR?: RunTokenScalarWhereWithAggregatesInput[]
    NOT?: RunTokenScalarWhereWithAggregatesInput | RunTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RunToken"> | string
    runId?: StringWithAggregatesFilter<"RunToken"> | string
    tokenAddress?: StringWithAggregatesFilter<"RunToken"> | string
    poolAddress?: StringWithAggregatesFilter<"RunToken"> | string
    symbol?: StringWithAggregatesFilter<"RunToken"> | string
    name?: StringWithAggregatesFilter<"RunToken"> | string
    imageUrl?: StringNullableWithAggregatesFilter<"RunToken"> | string | null
    coinGeckoId?: StringNullableWithAggregatesFilter<"RunToken"> | string | null
    dex?: StringNullableWithAggregatesFilter<"RunToken"> | string | null
    source?: EnumRunTokenSourceWithAggregatesFilter<"RunToken"> | $Enums.RunTokenSource
    heat?: IntWithAggregatesFilter<"RunToken"> | number
    priceUsd?: FloatWithAggregatesFilter<"RunToken"> | number
    liquidityUsd?: FloatWithAggregatesFilter<"RunToken"> | number
    fdvUsd?: FloatNullableWithAggregatesFilter<"RunToken"> | number | null
    volume24hUsd?: FloatWithAggregatesFilter<"RunToken"> | number
    change1hPct?: FloatWithAggregatesFilter<"RunToken"> | number
    change24hPct?: FloatWithAggregatesFilter<"RunToken"> | number
    uniqueTraders1h?: IntWithAggregatesFilter<"RunToken"> | number
    poolCreatedAt?: DateTimeWithAggregatesFilter<"RunToken"> | Date | string
  }

  export type RunEntryWhereInput = {
    AND?: RunEntryWhereInput | RunEntryWhereInput[]
    OR?: RunEntryWhereInput[]
    NOT?: RunEntryWhereInput | RunEntryWhereInput[]
    id?: StringFilter<"RunEntry"> | string
    runId?: StringFilter<"RunEntry"> | string
    userId?: StringNullableFilter<"RunEntry"> | string | null
    isBot?: BoolFilter<"RunEntry"> | boolean
    displayName?: StringFilter<"RunEntry"> | string
    finalScore?: FloatNullableFilter<"RunEntry"> | number | null
    finalRank?: IntNullableFilter<"RunEntry"> | number | null
    createdAt?: DateTimeFilter<"RunEntry"> | Date | string
    updatedAt?: DateTimeFilter<"RunEntry"> | Date | string
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    picks?: RunPickListRelationFilter
    payment?: XOR<RunPaymentNullableScalarRelationFilter, RunPaymentWhereInput> | null
  }

  export type RunEntryOrderByWithRelationInput = {
    id?: SortOrder
    runId?: SortOrder
    userId?: SortOrderInput | SortOrder
    isBot?: SortOrder
    displayName?: SortOrder
    finalScore?: SortOrderInput | SortOrder
    finalRank?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    run?: RunOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
    picks?: RunPickOrderByRelationAggregateInput
    payment?: RunPaymentOrderByWithRelationInput
  }

  export type RunEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    runId_userId?: RunEntryRunIdUserIdCompoundUniqueInput
    AND?: RunEntryWhereInput | RunEntryWhereInput[]
    OR?: RunEntryWhereInput[]
    NOT?: RunEntryWhereInput | RunEntryWhereInput[]
    runId?: StringFilter<"RunEntry"> | string
    userId?: StringNullableFilter<"RunEntry"> | string | null
    isBot?: BoolFilter<"RunEntry"> | boolean
    displayName?: StringFilter<"RunEntry"> | string
    finalScore?: FloatNullableFilter<"RunEntry"> | number | null
    finalRank?: IntNullableFilter<"RunEntry"> | number | null
    createdAt?: DateTimeFilter<"RunEntry"> | Date | string
    updatedAt?: DateTimeFilter<"RunEntry"> | Date | string
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    picks?: RunPickListRelationFilter
    payment?: XOR<RunPaymentNullableScalarRelationFilter, RunPaymentWhereInput> | null
  }, "id" | "runId_userId">

  export type RunEntryOrderByWithAggregationInput = {
    id?: SortOrder
    runId?: SortOrder
    userId?: SortOrderInput | SortOrder
    isBot?: SortOrder
    displayName?: SortOrder
    finalScore?: SortOrderInput | SortOrder
    finalRank?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RunEntryCountOrderByAggregateInput
    _avg?: RunEntryAvgOrderByAggregateInput
    _max?: RunEntryMaxOrderByAggregateInput
    _min?: RunEntryMinOrderByAggregateInput
    _sum?: RunEntrySumOrderByAggregateInput
  }

  export type RunEntryScalarWhereWithAggregatesInput = {
    AND?: RunEntryScalarWhereWithAggregatesInput | RunEntryScalarWhereWithAggregatesInput[]
    OR?: RunEntryScalarWhereWithAggregatesInput[]
    NOT?: RunEntryScalarWhereWithAggregatesInput | RunEntryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RunEntry"> | string
    runId?: StringWithAggregatesFilter<"RunEntry"> | string
    userId?: StringNullableWithAggregatesFilter<"RunEntry"> | string | null
    isBot?: BoolWithAggregatesFilter<"RunEntry"> | boolean
    displayName?: StringWithAggregatesFilter<"RunEntry"> | string
    finalScore?: FloatNullableWithAggregatesFilter<"RunEntry"> | number | null
    finalRank?: IntNullableWithAggregatesFilter<"RunEntry"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"RunEntry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RunEntry"> | Date | string
  }

  export type RunPickWhereInput = {
    AND?: RunPickWhereInput | RunPickWhereInput[]
    OR?: RunPickWhereInput[]
    NOT?: RunPickWhereInput | RunPickWhereInput[]
    id?: StringFilter<"RunPick"> | string
    entryId?: StringFilter<"RunPick"> | string
    runTokenId?: StringFilter<"RunPick"> | string
    role?: EnumRunPickRoleFilter<"RunPick"> | $Enums.RunPickRole
    slot?: IntFilter<"RunPick"> | number
    fromTick?: IntNullableFilter<"RunPick"> | number | null
    toTick?: IntNullableFilter<"RunPick"> | number | null
    endReason?: EnumRunPickEndNullableFilter<"RunPick"> | $Enums.RunPickEnd | null
    entry?: XOR<RunEntryScalarRelationFilter, RunEntryWhereInput>
    runToken?: XOR<RunTokenScalarRelationFilter, RunTokenWhereInput>
  }

  export type RunPickOrderByWithRelationInput = {
    id?: SortOrder
    entryId?: SortOrder
    runTokenId?: SortOrder
    role?: SortOrder
    slot?: SortOrder
    fromTick?: SortOrderInput | SortOrder
    toTick?: SortOrderInput | SortOrder
    endReason?: SortOrderInput | SortOrder
    entry?: RunEntryOrderByWithRelationInput
    runToken?: RunTokenOrderByWithRelationInput
  }

  export type RunPickWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RunPickWhereInput | RunPickWhereInput[]
    OR?: RunPickWhereInput[]
    NOT?: RunPickWhereInput | RunPickWhereInput[]
    entryId?: StringFilter<"RunPick"> | string
    runTokenId?: StringFilter<"RunPick"> | string
    role?: EnumRunPickRoleFilter<"RunPick"> | $Enums.RunPickRole
    slot?: IntFilter<"RunPick"> | number
    fromTick?: IntNullableFilter<"RunPick"> | number | null
    toTick?: IntNullableFilter<"RunPick"> | number | null
    endReason?: EnumRunPickEndNullableFilter<"RunPick"> | $Enums.RunPickEnd | null
    entry?: XOR<RunEntryScalarRelationFilter, RunEntryWhereInput>
    runToken?: XOR<RunTokenScalarRelationFilter, RunTokenWhereInput>
  }, "id">

  export type RunPickOrderByWithAggregationInput = {
    id?: SortOrder
    entryId?: SortOrder
    runTokenId?: SortOrder
    role?: SortOrder
    slot?: SortOrder
    fromTick?: SortOrderInput | SortOrder
    toTick?: SortOrderInput | SortOrder
    endReason?: SortOrderInput | SortOrder
    _count?: RunPickCountOrderByAggregateInput
    _avg?: RunPickAvgOrderByAggregateInput
    _max?: RunPickMaxOrderByAggregateInput
    _min?: RunPickMinOrderByAggregateInput
    _sum?: RunPickSumOrderByAggregateInput
  }

  export type RunPickScalarWhereWithAggregatesInput = {
    AND?: RunPickScalarWhereWithAggregatesInput | RunPickScalarWhereWithAggregatesInput[]
    OR?: RunPickScalarWhereWithAggregatesInput[]
    NOT?: RunPickScalarWhereWithAggregatesInput | RunPickScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RunPick"> | string
    entryId?: StringWithAggregatesFilter<"RunPick"> | string
    runTokenId?: StringWithAggregatesFilter<"RunPick"> | string
    role?: EnumRunPickRoleWithAggregatesFilter<"RunPick"> | $Enums.RunPickRole
    slot?: IntWithAggregatesFilter<"RunPick"> | number
    fromTick?: IntNullableWithAggregatesFilter<"RunPick"> | number | null
    toTick?: IntNullableWithAggregatesFilter<"RunPick"> | number | null
    endReason?: EnumRunPickEndNullableWithAggregatesFilter<"RunPick"> | $Enums.RunPickEnd | null
  }

  export type RunPaymentWhereInput = {
    AND?: RunPaymentWhereInput | RunPaymentWhereInput[]
    OR?: RunPaymentWhereInput[]
    NOT?: RunPaymentWhereInput | RunPaymentWhereInput[]
    id?: StringFilter<"RunPayment"> | string
    userId?: StringFilter<"RunPayment"> | string
    runId?: StringFilter<"RunPayment"> | string
    runEntryId?: StringNullableFilter<"RunPayment"> | string | null
    amountUsd?: DecimalFilter<"RunPayment"> | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFilter<"RunPayment"> | bigint | number
    signature?: StringFilter<"RunPayment"> | string
    status?: EnumTransactionStatusFilter<"RunPayment"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"RunPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"RunPayment"> | Date | string
    updatedAt?: DateTimeFilter<"RunPayment"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    runEntry?: XOR<RunEntryNullableScalarRelationFilter, RunEntryWhereInput> | null
  }

  export type RunPaymentOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    runId?: SortOrder
    runEntryId?: SortOrderInput | SortOrder
    amountUsd?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    run?: RunOrderByWithRelationInput
    runEntry?: RunEntryOrderByWithRelationInput
  }

  export type RunPaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    runEntryId?: string
    signature?: string
    AND?: RunPaymentWhereInput | RunPaymentWhereInput[]
    OR?: RunPaymentWhereInput[]
    NOT?: RunPaymentWhereInput | RunPaymentWhereInput[]
    userId?: StringFilter<"RunPayment"> | string
    runId?: StringFilter<"RunPayment"> | string
    amountUsd?: DecimalFilter<"RunPayment"> | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFilter<"RunPayment"> | bigint | number
    status?: EnumTransactionStatusFilter<"RunPayment"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"RunPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"RunPayment"> | Date | string
    updatedAt?: DateTimeFilter<"RunPayment"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    run?: XOR<RunScalarRelationFilter, RunWhereInput>
    runEntry?: XOR<RunEntryNullableScalarRelationFilter, RunEntryWhereInput> | null
  }, "id" | "runEntryId" | "signature">

  export type RunPaymentOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    runId?: SortOrder
    runEntryId?: SortOrderInput | SortOrder
    amountUsd?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RunPaymentCountOrderByAggregateInput
    _avg?: RunPaymentAvgOrderByAggregateInput
    _max?: RunPaymentMaxOrderByAggregateInput
    _min?: RunPaymentMinOrderByAggregateInput
    _sum?: RunPaymentSumOrderByAggregateInput
  }

  export type RunPaymentScalarWhereWithAggregatesInput = {
    AND?: RunPaymentScalarWhereWithAggregatesInput | RunPaymentScalarWhereWithAggregatesInput[]
    OR?: RunPaymentScalarWhereWithAggregatesInput[]
    NOT?: RunPaymentScalarWhereWithAggregatesInput | RunPaymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RunPayment"> | string
    userId?: StringWithAggregatesFilter<"RunPayment"> | string
    runId?: StringWithAggregatesFilter<"RunPayment"> | string
    runEntryId?: StringNullableWithAggregatesFilter<"RunPayment"> | string | null
    amountUsd?: DecimalWithAggregatesFilter<"RunPayment"> | Decimal | DecimalJsLike | number | string
    lamports?: BigIntWithAggregatesFilter<"RunPayment"> | bigint | number
    signature?: StringWithAggregatesFilter<"RunPayment"> | string
    status?: EnumTransactionStatusWithAggregatesFilter<"RunPayment"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableWithAggregatesFilter<"RunPayment"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"RunPayment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RunPayment"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
    runEntries?: RunEntryCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentCreateNestedManyWithoutUserInput
    createdRuns?: RunCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
    runEntries?: RunEntryUncheckedCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentUncheckedCreateNestedManyWithoutUserInput
    createdRuns?: RunUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUpdateManyWithoutUserNestedInput
    createdRuns?: RunUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUncheckedUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUncheckedUpdateManyWithoutUserNestedInput
    createdRuns?: RunUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamCreateInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
    picks?: TeamPickCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateInput = {
    id?: string
    name: string
    userId: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
    picks?: TeamPickUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamCreateManyInput = {
    id?: string
    name: string
    userId: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickCreateInput = {
    id?: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
    team: TeamCreateNestedOneWithoutPicksInput
  }

  export type TeamPickUncheckedCreateInput = {
    id?: string
    teamId: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
  }

  export type TeamPickUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutPicksNestedInput
  }

  export type TeamPickUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickCreateManyInput = {
    id?: string
    teamId: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
  }

  export type TeamPickUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestCreateInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutContestNestedInput
  }

  export type ContestCreateManyInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestTokenCreateInput = {
    id?: string
    coinGeckoId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
    contest: ContestCreateNestedOneWithoutContestTokensInput
  }

  export type ContestTokenUncheckedCreateInput = {
    id?: string
    coinGeckoId: string
    contestId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
  }

  export type ContestTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
    contest?: ContestUpdateOneRequiredWithoutContestTokensNestedInput
  }

  export type ContestTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestTokenCreateManyInput = {
    id?: string
    coinGeckoId: string
    contestId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
  }

  export type ContestTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestEntryCreateInput = {
    id?: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
    team: TeamCreateNestedOneWithoutContestEntriesInput
    contest: ContestCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateInput = {
    id?: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutContestEntriesNestedInput
    contest?: ContestUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryCreateManyInput = {
    id?: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateInput = {
    id?: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTransactionsInput
    team: TeamCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateInput = {
    id?: string
    userId: string
    teamId: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTransactionsNestedInput
    team?: TeamUpdateOneRequiredWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyInput = {
    id?: string
    userId: string
    teamId: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunCreateInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: UserCreateNestedOneWithoutCreatedRunsInput
    payments?: RunPaymentCreateNestedManyWithoutRunInput
    tokens?: RunTokenCreateNestedManyWithoutRunInput
    entries?: RunEntryCreateNestedManyWithoutRunInput
  }

  export type RunUncheckedCreateInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    createdById?: string | null
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: RunPaymentUncheckedCreateNestedManyWithoutRunInput
    tokens?: RunTokenUncheckedCreateNestedManyWithoutRunInput
    entries?: RunEntryUncheckedCreateNestedManyWithoutRunInput
  }

  export type RunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneWithoutCreatedRunsNestedInput
    payments?: RunPaymentUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUpdateManyWithoutRunNestedInput
    entries?: RunEntryUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: RunPaymentUncheckedUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUncheckedUpdateManyWithoutRunNestedInput
    entries?: RunEntryUncheckedUpdateManyWithoutRunNestedInput
  }

  export type RunCreateManyInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    createdById?: string | null
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunTokenCreateInput = {
    id?: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
    run: RunCreateNestedOneWithoutTokensInput
    picks?: RunPickCreateNestedManyWithoutRunTokenInput
  }

  export type RunTokenUncheckedCreateInput = {
    id?: string
    runId: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutRunTokenInput
  }

  export type RunTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutTokensNestedInput
    picks?: RunPickUpdateManyWithoutRunTokenNestedInput
  }

  export type RunTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutRunTokenNestedInput
  }

  export type RunTokenCreateManyInput = {
    id?: string
    runId: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
  }

  export type RunTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunEntryCreateInput = {
    id?: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    run: RunCreateNestedOneWithoutEntriesInput
    user?: UserCreateNestedOneWithoutRunEntriesInput
    picks?: RunPickCreateNestedManyWithoutEntryInput
    payment?: RunPaymentCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryUncheckedCreateInput = {
    id?: string
    runId: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutEntryInput
    payment?: RunPaymentUncheckedCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutEntriesNestedInput
    user?: UserUpdateOneWithoutRunEntriesNestedInput
    picks?: RunPickUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUncheckedUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryCreateManyInput = {
    id?: string
    runId: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPickCreateInput = {
    id?: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
    entry: RunEntryCreateNestedOneWithoutPicksInput
    runToken: RunTokenCreateNestedOneWithoutPicksInput
  }

  export type RunPickUncheckedCreateInput = {
    id?: string
    entryId: string
    runTokenId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
    entry?: RunEntryUpdateOneRequiredWithoutPicksNestedInput
    runToken?: RunTokenUpdateOneRequiredWithoutPicksNestedInput
  }

  export type RunPickUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    entryId?: StringFieldUpdateOperationsInput | string
    runTokenId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPickCreateManyInput = {
    id?: string
    entryId: string
    runTokenId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPickUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    entryId?: StringFieldUpdateOperationsInput | string
    runTokenId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPaymentCreateInput = {
    id?: string
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutRunPaymentsInput
    run: RunCreateNestedOneWithoutPaymentsInput
    runEntry?: RunEntryCreateNestedOneWithoutPaymentInput
  }

  export type RunPaymentUncheckedCreateInput = {
    id?: string
    userId: string
    runId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRunPaymentsNestedInput
    run?: RunUpdateOneRequiredWithoutPaymentsNestedInput
    runEntry?: RunEntryUpdateOneWithoutPaymentNestedInput
  }

  export type RunPaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentCreateManyInput = {
    id?: string
    userId: string
    runId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type TeamListRelationFilter = {
    every?: TeamWhereInput
    some?: TeamWhereInput
    none?: TeamWhereInput
  }

  export type TransactionListRelationFilter = {
    every?: TransactionWhereInput
    some?: TransactionWhereInput
    none?: TransactionWhereInput
  }

  export type RunEntryListRelationFilter = {
    every?: RunEntryWhereInput
    some?: RunEntryWhereInput
    none?: RunEntryWhereInput
  }

  export type RunPaymentListRelationFilter = {
    every?: RunPaymentWhereInput
    some?: RunPaymentWhereInput
    none?: RunPaymentWhereInput
  }

  export type RunListRelationFilter = {
    every?: RunWhereInput
    some?: RunWhereInput
    none?: RunWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TeamOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RunEntryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RunPaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RunOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    privyId?: SortOrder
    walletAddress?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    privyId?: SortOrder
    walletAddress?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    privyId?: SortOrder
    walletAddress?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type EnumContestFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatFilter<$PrismaModel> | $Enums.ContestFormat
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type TransactionNullableScalarRelationFilter = {
    is?: TransactionWhereInput | null
    isNot?: TransactionWhereInput | null
  }

  export type ContestEntryListRelationFilter = {
    every?: ContestEntryWhereInput
    some?: ContestEntryWhereInput
    none?: ContestEntryWhereInput
  }

  export type TeamPickListRelationFilter = {
    every?: TeamPickWhereInput
    some?: TeamPickWhereInput
    none?: TeamPickWhereInput
  }

  export type ContestEntryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamPickOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    coinGeckoIds?: SortOrder
    format?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeamMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    format?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeamMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    format?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumContestFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatWithAggregatesFilter<$PrismaModel> | $Enums.ContestFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestFormatFilter<$PrismaModel>
    _max?: NestedEnumContestFormatFilter<$PrismaModel>
  }

  export type EnumTeamRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.TeamRole | EnumTeamRoleFieldRefInput<$PrismaModel>
    in?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumTeamRoleFilter<$PrismaModel> | $Enums.TeamRole
  }

  export type TeamScalarRelationFilter = {
    is?: TeamWhereInput
    isNot?: TeamWhereInput
  }

  export type TeamPickTeamIdRoleCompoundUniqueInput = {
    teamId: string
    role: $Enums.TeamRole
  }

  export type TeamPickTeamIdCoinGeckoIdCompoundUniqueInput = {
    teamId: string
    coinGeckoId: string
  }

  export type TeamPickCountOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    coinGeckoId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type TeamPickMaxOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    coinGeckoId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type TeamPickMinOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    coinGeckoId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumTeamRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TeamRole | EnumTeamRoleFieldRefInput<$PrismaModel>
    in?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumTeamRoleWithAggregatesFilter<$PrismaModel> | $Enums.TeamRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTeamRoleFilter<$PrismaModel>
    _max?: NestedEnumTeamRoleFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type EnumContestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusFilter<$PrismaModel> | $Enums.ContestStatus
  }

  export type ContestTokenListRelationFilter = {
    every?: ContestTokenWhereInput
    some?: ContestTokenWhereInput
    none?: ContestTokenWhereInput
  }

  export type ContestTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContestCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestAvgOrderByAggregateInput = {
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
  }

  export type ContestMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestSumOrderByAggregateInput = {
    size?: SortOrder
    entryFee?: SortOrder
    prizePool?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type EnumContestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestStatusFilter<$PrismaModel>
    _max?: NestedEnumContestStatusFilter<$PrismaModel>
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type ContestScalarRelationFilter = {
    is?: ContestWhereInput
    isNot?: ContestWhereInput
  }

  export type ContestTokenContestIdCoinGeckoIdCompoundUniqueInput = {
    contestId: string
    coinGeckoId: string
  }

  export type ContestTokenCountOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    contestId?: SortOrder
    startPrice?: SortOrder
    endPrice?: SortOrder
    startPriceCapturedAt?: SortOrder
    endPriceCapturedAt?: SortOrder
    points?: SortOrder
  }

  export type ContestTokenAvgOrderByAggregateInput = {
    startPrice?: SortOrder
    endPrice?: SortOrder
    points?: SortOrder
  }

  export type ContestTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    contestId?: SortOrder
    startPrice?: SortOrder
    endPrice?: SortOrder
    startPriceCapturedAt?: SortOrder
    endPriceCapturedAt?: SortOrder
    points?: SortOrder
  }

  export type ContestTokenMinOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    contestId?: SortOrder
    startPrice?: SortOrder
    endPrice?: SortOrder
    startPriceCapturedAt?: SortOrder
    endPriceCapturedAt?: SortOrder
    points?: SortOrder
  }

  export type ContestTokenSumOrderByAggregateInput = {
    startPrice?: SortOrder
    endPrice?: SortOrder
    points?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ContestEntryTeamIdContestIdCompoundUniqueInput = {
    teamId: string
    contestId: string
  }

  export type ContestEntryCountOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntryAvgOrderByAggregateInput = {
    totalPoints?: SortOrder
  }

  export type ContestEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntryMinOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntrySumOrderByAggregateInput = {
    totalPoints?: SortOrder
  }

  export type EnumTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusFilter<$PrismaModel> | $Enums.TransactionStatus
  }

  export type TransactionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionAvgOrderByAggregateInput = {
    lamports?: SortOrder
  }

  export type TransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionSumOrderByAggregateInput = {
    lamports?: SortOrder
  }

  export type EnumTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumTransactionStatusFilter<$PrismaModel>
  }

  export type EnumRunFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.RunFormat | EnumRunFormatFieldRefInput<$PrismaModel>
    in?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumRunFormatFilter<$PrismaModel> | $Enums.RunFormat
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type EnumRunThemeFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTheme | EnumRunThemeFieldRefInput<$PrismaModel>
    in?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    not?: NestedEnumRunThemeFilter<$PrismaModel> | $Enums.RunTheme
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type RunTokenListRelationFilter = {
    every?: RunTokenWhereInput
    some?: RunTokenWhereInput
    none?: RunTokenWhereInput
  }

  export type RunTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RunCountOrderByAggregateInput = {
    id?: SortOrder
    format?: SortOrder
    entryFeeUsd?: SortOrder
    theme?: SortOrder
    name?: SortOrder
    slotKey?: SortOrder
    draftOpensAt?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
    dataSource?: SortOrder
    createdById?: SortOrder
    botsFilledAt?: SortOrder
    settledAt?: SortOrder
    finalState?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunAvgOrderByAggregateInput = {
    entryFeeUsd?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
  }

  export type RunMaxOrderByAggregateInput = {
    id?: SortOrder
    format?: SortOrder
    entryFeeUsd?: SortOrder
    theme?: SortOrder
    name?: SortOrder
    slotKey?: SortOrder
    draftOpensAt?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
    dataSource?: SortOrder
    createdById?: SortOrder
    botsFilledAt?: SortOrder
    settledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunMinOrderByAggregateInput = {
    id?: SortOrder
    format?: SortOrder
    entryFeeUsd?: SortOrder
    theme?: SortOrder
    name?: SortOrder
    slotKey?: SortOrder
    draftOpensAt?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
    dataSource?: SortOrder
    createdById?: SortOrder
    botsFilledAt?: SortOrder
    settledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunSumOrderByAggregateInput = {
    entryFeeUsd?: SortOrder
    tickSeconds?: SortOrder
    maxPlayers?: SortOrder
    heatBudget?: SortOrder
  }

  export type EnumRunFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunFormat | EnumRunFormatFieldRefInput<$PrismaModel>
    in?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumRunFormatWithAggregatesFilter<$PrismaModel> | $Enums.RunFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunFormatFilter<$PrismaModel>
    _max?: NestedEnumRunFormatFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumRunThemeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTheme | EnumRunThemeFieldRefInput<$PrismaModel>
    in?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    not?: NestedEnumRunThemeWithAggregatesFilter<$PrismaModel> | $Enums.RunTheme
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunThemeFilter<$PrismaModel>
    _max?: NestedEnumRunThemeFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type EnumRunTokenSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTokenSource | EnumRunTokenSourceFieldRefInput<$PrismaModel>
    in?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumRunTokenSourceFilter<$PrismaModel> | $Enums.RunTokenSource
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type RunScalarRelationFilter = {
    is?: RunWhereInput
    isNot?: RunWhereInput
  }

  export type RunPickListRelationFilter = {
    every?: RunPickWhereInput
    some?: RunPickWhereInput
    none?: RunPickWhereInput
  }

  export type RunPickOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RunTokenRunIdTokenAddressCompoundUniqueInput = {
    runId: string
    tokenAddress: string
  }

  export type RunTokenCountOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    tokenAddress?: SortOrder
    poolAddress?: SortOrder
    symbol?: SortOrder
    name?: SortOrder
    imageUrl?: SortOrder
    coinGeckoId?: SortOrder
    dex?: SortOrder
    source?: SortOrder
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
    poolCreatedAt?: SortOrder
  }

  export type RunTokenAvgOrderByAggregateInput = {
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
  }

  export type RunTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    tokenAddress?: SortOrder
    poolAddress?: SortOrder
    symbol?: SortOrder
    name?: SortOrder
    imageUrl?: SortOrder
    coinGeckoId?: SortOrder
    dex?: SortOrder
    source?: SortOrder
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
    poolCreatedAt?: SortOrder
  }

  export type RunTokenMinOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    tokenAddress?: SortOrder
    poolAddress?: SortOrder
    symbol?: SortOrder
    name?: SortOrder
    imageUrl?: SortOrder
    coinGeckoId?: SortOrder
    dex?: SortOrder
    source?: SortOrder
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
    poolCreatedAt?: SortOrder
  }

  export type RunTokenSumOrderByAggregateInput = {
    heat?: SortOrder
    priceUsd?: SortOrder
    liquidityUsd?: SortOrder
    fdvUsd?: SortOrder
    volume24hUsd?: SortOrder
    change1hPct?: SortOrder
    change24hPct?: SortOrder
    uniqueTraders1h?: SortOrder
  }

  export type EnumRunTokenSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTokenSource | EnumRunTokenSourceFieldRefInput<$PrismaModel>
    in?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumRunTokenSourceWithAggregatesFilter<$PrismaModel> | $Enums.RunTokenSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunTokenSourceFilter<$PrismaModel>
    _max?: NestedEnumRunTokenSourceFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type RunPaymentNullableScalarRelationFilter = {
    is?: RunPaymentWhereInput | null
    isNot?: RunPaymentWhereInput | null
  }

  export type RunEntryRunIdUserIdCompoundUniqueInput = {
    runId: string
    userId: string
  }

  export type RunEntryCountOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    userId?: SortOrder
    isBot?: SortOrder
    displayName?: SortOrder
    finalScore?: SortOrder
    finalRank?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunEntryAvgOrderByAggregateInput = {
    finalScore?: SortOrder
    finalRank?: SortOrder
  }

  export type RunEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    userId?: SortOrder
    isBot?: SortOrder
    displayName?: SortOrder
    finalScore?: SortOrder
    finalRank?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunEntryMinOrderByAggregateInput = {
    id?: SortOrder
    runId?: SortOrder
    userId?: SortOrder
    isBot?: SortOrder
    displayName?: SortOrder
    finalScore?: SortOrder
    finalRank?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunEntrySumOrderByAggregateInput = {
    finalScore?: SortOrder
    finalRank?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumRunPickRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickRole | EnumRunPickRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRunPickRoleFilter<$PrismaModel> | $Enums.RunPickRole
  }

  export type EnumRunPickEndNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickEnd | EnumRunPickEndFieldRefInput<$PrismaModel> | null
    in?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRunPickEndNullableFilter<$PrismaModel> | $Enums.RunPickEnd | null
  }

  export type RunEntryScalarRelationFilter = {
    is?: RunEntryWhereInput
    isNot?: RunEntryWhereInput
  }

  export type RunTokenScalarRelationFilter = {
    is?: RunTokenWhereInput
    isNot?: RunTokenWhereInput
  }

  export type RunPickCountOrderByAggregateInput = {
    id?: SortOrder
    entryId?: SortOrder
    runTokenId?: SortOrder
    role?: SortOrder
    slot?: SortOrder
    fromTick?: SortOrder
    toTick?: SortOrder
    endReason?: SortOrder
  }

  export type RunPickAvgOrderByAggregateInput = {
    slot?: SortOrder
    fromTick?: SortOrder
    toTick?: SortOrder
  }

  export type RunPickMaxOrderByAggregateInput = {
    id?: SortOrder
    entryId?: SortOrder
    runTokenId?: SortOrder
    role?: SortOrder
    slot?: SortOrder
    fromTick?: SortOrder
    toTick?: SortOrder
    endReason?: SortOrder
  }

  export type RunPickMinOrderByAggregateInput = {
    id?: SortOrder
    entryId?: SortOrder
    runTokenId?: SortOrder
    role?: SortOrder
    slot?: SortOrder
    fromTick?: SortOrder
    toTick?: SortOrder
    endReason?: SortOrder
  }

  export type RunPickSumOrderByAggregateInput = {
    slot?: SortOrder
    fromTick?: SortOrder
    toTick?: SortOrder
  }

  export type EnumRunPickRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickRole | EnumRunPickRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRunPickRoleWithAggregatesFilter<$PrismaModel> | $Enums.RunPickRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunPickRoleFilter<$PrismaModel>
    _max?: NestedEnumRunPickRoleFilter<$PrismaModel>
  }

  export type EnumRunPickEndNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickEnd | EnumRunPickEndFieldRefInput<$PrismaModel> | null
    in?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRunPickEndNullableWithAggregatesFilter<$PrismaModel> | $Enums.RunPickEnd | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumRunPickEndNullableFilter<$PrismaModel>
    _max?: NestedEnumRunPickEndNullableFilter<$PrismaModel>
  }

  export type RunEntryNullableScalarRelationFilter = {
    is?: RunEntryWhereInput | null
    isNot?: RunEntryWhereInput | null
  }

  export type RunPaymentCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    runId?: SortOrder
    runEntryId?: SortOrder
    amountUsd?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunPaymentAvgOrderByAggregateInput = {
    amountUsd?: SortOrder
    lamports?: SortOrder
  }

  export type RunPaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    runId?: SortOrder
    runEntryId?: SortOrder
    amountUsd?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunPaymentMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    runId?: SortOrder
    runEntryId?: SortOrder
    amountUsd?: SortOrder
    lamports?: SortOrder
    signature?: SortOrder
    status?: SortOrder
    confirmationTimeStamp?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RunPaymentSumOrderByAggregateInput = {
    amountUsd?: SortOrder
    lamports?: SortOrder
  }

  export type TeamCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
  }

  export type TransactionCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type RunEntryCreateNestedManyWithoutUserInput = {
    create?: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput> | RunEntryCreateWithoutUserInput[] | RunEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutUserInput | RunEntryCreateOrConnectWithoutUserInput[]
    createMany?: RunEntryCreateManyUserInputEnvelope
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
  }

  export type RunPaymentCreateNestedManyWithoutUserInput = {
    create?: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput> | RunPaymentCreateWithoutUserInput[] | RunPaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutUserInput | RunPaymentCreateOrConnectWithoutUserInput[]
    createMany?: RunPaymentCreateManyUserInputEnvelope
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
  }

  export type RunCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput> | RunCreateWithoutCreatedByInput[] | RunUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: RunCreateOrConnectWithoutCreatedByInput | RunCreateOrConnectWithoutCreatedByInput[]
    createMany?: RunCreateManyCreatedByInputEnvelope
    connect?: RunWhereUniqueInput | RunWhereUniqueInput[]
  }

  export type TeamUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type RunEntryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput> | RunEntryCreateWithoutUserInput[] | RunEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutUserInput | RunEntryCreateOrConnectWithoutUserInput[]
    createMany?: RunEntryCreateManyUserInputEnvelope
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
  }

  export type RunPaymentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput> | RunPaymentCreateWithoutUserInput[] | RunPaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutUserInput | RunPaymentCreateOrConnectWithoutUserInput[]
    createMany?: RunPaymentCreateManyUserInputEnvelope
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
  }

  export type RunUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput> | RunCreateWithoutCreatedByInput[] | RunUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: RunCreateOrConnectWithoutCreatedByInput | RunCreateOrConnectWithoutCreatedByInput[]
    createMany?: RunCreateManyCreatedByInputEnvelope
    connect?: RunWhereUniqueInput | RunWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TeamUpdateManyWithoutUserNestedInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    upsert?: TeamUpsertWithWhereUniqueWithoutUserInput | TeamUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    set?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    disconnect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    delete?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    update?: TeamUpdateWithWhereUniqueWithoutUserInput | TeamUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TeamUpdateManyWithWhereWithoutUserInput | TeamUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TeamScalarWhereInput | TeamScalarWhereInput[]
  }

  export type TransactionUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutUserInput | TransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutUserInput | TransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutUserInput | TransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type RunEntryUpdateManyWithoutUserNestedInput = {
    create?: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput> | RunEntryCreateWithoutUserInput[] | RunEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutUserInput | RunEntryCreateOrConnectWithoutUserInput[]
    upsert?: RunEntryUpsertWithWhereUniqueWithoutUserInput | RunEntryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RunEntryCreateManyUserInputEnvelope
    set?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    disconnect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    delete?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    update?: RunEntryUpdateWithWhereUniqueWithoutUserInput | RunEntryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RunEntryUpdateManyWithWhereWithoutUserInput | RunEntryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
  }

  export type RunPaymentUpdateManyWithoutUserNestedInput = {
    create?: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput> | RunPaymentCreateWithoutUserInput[] | RunPaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutUserInput | RunPaymentCreateOrConnectWithoutUserInput[]
    upsert?: RunPaymentUpsertWithWhereUniqueWithoutUserInput | RunPaymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RunPaymentCreateManyUserInputEnvelope
    set?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    disconnect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    delete?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    update?: RunPaymentUpdateWithWhereUniqueWithoutUserInput | RunPaymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RunPaymentUpdateManyWithWhereWithoutUserInput | RunPaymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
  }

  export type RunUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput> | RunCreateWithoutCreatedByInput[] | RunUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: RunCreateOrConnectWithoutCreatedByInput | RunCreateOrConnectWithoutCreatedByInput[]
    upsert?: RunUpsertWithWhereUniqueWithoutCreatedByInput | RunUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: RunCreateManyCreatedByInputEnvelope
    set?: RunWhereUniqueInput | RunWhereUniqueInput[]
    disconnect?: RunWhereUniqueInput | RunWhereUniqueInput[]
    delete?: RunWhereUniqueInput | RunWhereUniqueInput[]
    connect?: RunWhereUniqueInput | RunWhereUniqueInput[]
    update?: RunUpdateWithWhereUniqueWithoutCreatedByInput | RunUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: RunUpdateManyWithWhereWithoutCreatedByInput | RunUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: RunScalarWhereInput | RunScalarWhereInput[]
  }

  export type TeamUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    upsert?: TeamUpsertWithWhereUniqueWithoutUserInput | TeamUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    set?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    disconnect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    delete?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
    update?: TeamUpdateWithWhereUniqueWithoutUserInput | TeamUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TeamUpdateManyWithWhereWithoutUserInput | TeamUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TeamScalarWhereInput | TeamScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutUserInput | TransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutUserInput | TransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutUserInput | TransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type RunEntryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput> | RunEntryCreateWithoutUserInput[] | RunEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutUserInput | RunEntryCreateOrConnectWithoutUserInput[]
    upsert?: RunEntryUpsertWithWhereUniqueWithoutUserInput | RunEntryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RunEntryCreateManyUserInputEnvelope
    set?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    disconnect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    delete?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    update?: RunEntryUpdateWithWhereUniqueWithoutUserInput | RunEntryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RunEntryUpdateManyWithWhereWithoutUserInput | RunEntryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
  }

  export type RunPaymentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput> | RunPaymentCreateWithoutUserInput[] | RunPaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutUserInput | RunPaymentCreateOrConnectWithoutUserInput[]
    upsert?: RunPaymentUpsertWithWhereUniqueWithoutUserInput | RunPaymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RunPaymentCreateManyUserInputEnvelope
    set?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    disconnect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    delete?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    update?: RunPaymentUpdateWithWhereUniqueWithoutUserInput | RunPaymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RunPaymentUpdateManyWithWhereWithoutUserInput | RunPaymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
  }

  export type RunUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput> | RunCreateWithoutCreatedByInput[] | RunUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: RunCreateOrConnectWithoutCreatedByInput | RunCreateOrConnectWithoutCreatedByInput[]
    upsert?: RunUpsertWithWhereUniqueWithoutCreatedByInput | RunUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: RunCreateManyCreatedByInputEnvelope
    set?: RunWhereUniqueInput | RunWhereUniqueInput[]
    disconnect?: RunWhereUniqueInput | RunWhereUniqueInput[]
    delete?: RunWhereUniqueInput | RunWhereUniqueInput[]
    connect?: RunWhereUniqueInput | RunWhereUniqueInput[]
    update?: RunUpdateWithWhereUniqueWithoutCreatedByInput | RunUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: RunUpdateManyWithWhereWithoutCreatedByInput | RunUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: RunScalarWhereInput | RunScalarWhereInput[]
  }

  export type TeamCreatecoinGeckoIdsInput = {
    set: string[]
  }

  export type UserCreateNestedOneWithoutTeamsInput = {
    create?: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeamsInput
    connect?: UserWhereUniqueInput
  }

  export type TransactionCreateNestedOneWithoutTeamInput = {
    create?: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutTeamInput
    connect?: TransactionWhereUniqueInput
  }

  export type ContestEntryCreateNestedManyWithoutTeamInput = {
    create?: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput> | ContestEntryCreateWithoutTeamInput[] | ContestEntryUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutTeamInput | ContestEntryCreateOrConnectWithoutTeamInput[]
    createMany?: ContestEntryCreateManyTeamInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type TeamPickCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput> | TeamPickCreateWithoutTeamInput[] | TeamPickUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamPickCreateOrConnectWithoutTeamInput | TeamPickCreateOrConnectWithoutTeamInput[]
    createMany?: TeamPickCreateManyTeamInputEnvelope
    connect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedOneWithoutTeamInput = {
    create?: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutTeamInput
    connect?: TransactionWhereUniqueInput
  }

  export type ContestEntryUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput> | ContestEntryCreateWithoutTeamInput[] | ContestEntryUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutTeamInput | ContestEntryCreateOrConnectWithoutTeamInput[]
    createMany?: ContestEntryCreateManyTeamInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type TeamPickUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput> | TeamPickCreateWithoutTeamInput[] | TeamPickUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamPickCreateOrConnectWithoutTeamInput | TeamPickCreateOrConnectWithoutTeamInput[]
    createMany?: TeamPickCreateManyTeamInputEnvelope
    connect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
  }

  export type TeamUpdatecoinGeckoIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumContestFormatFieldUpdateOperationsInput = {
    set?: $Enums.ContestFormat
  }

  export type UserUpdateOneRequiredWithoutTeamsNestedInput = {
    create?: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeamsInput
    upsert?: UserUpsertWithoutTeamsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTeamsInput, UserUpdateWithoutTeamsInput>, UserUncheckedUpdateWithoutTeamsInput>
  }

  export type TransactionUpdateOneWithoutTeamNestedInput = {
    create?: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutTeamInput
    upsert?: TransactionUpsertWithoutTeamInput
    disconnect?: TransactionWhereInput | boolean
    delete?: TransactionWhereInput | boolean
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutTeamInput, TransactionUpdateWithoutTeamInput>, TransactionUncheckedUpdateWithoutTeamInput>
  }

  export type ContestEntryUpdateManyWithoutTeamNestedInput = {
    create?: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput> | ContestEntryCreateWithoutTeamInput[] | ContestEntryUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutTeamInput | ContestEntryCreateOrConnectWithoutTeamInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutTeamInput | ContestEntryUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: ContestEntryCreateManyTeamInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutTeamInput | ContestEntryUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutTeamInput | ContestEntryUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
  }

  export type TeamPickUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput> | TeamPickCreateWithoutTeamInput[] | TeamPickUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamPickCreateOrConnectWithoutTeamInput | TeamPickCreateOrConnectWithoutTeamInput[]
    upsert?: TeamPickUpsertWithWhereUniqueWithoutTeamInput | TeamPickUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamPickCreateManyTeamInputEnvelope
    set?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    disconnect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    delete?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    connect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    update?: TeamPickUpdateWithWhereUniqueWithoutTeamInput | TeamPickUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamPickUpdateManyWithWhereWithoutTeamInput | TeamPickUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamPickScalarWhereInput | TeamPickScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateOneWithoutTeamNestedInput = {
    create?: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutTeamInput
    upsert?: TransactionUpsertWithoutTeamInput
    disconnect?: TransactionWhereInput | boolean
    delete?: TransactionWhereInput | boolean
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutTeamInput, TransactionUpdateWithoutTeamInput>, TransactionUncheckedUpdateWithoutTeamInput>
  }

  export type ContestEntryUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput> | ContestEntryCreateWithoutTeamInput[] | ContestEntryUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutTeamInput | ContestEntryCreateOrConnectWithoutTeamInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutTeamInput | ContestEntryUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: ContestEntryCreateManyTeamInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutTeamInput | ContestEntryUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutTeamInput | ContestEntryUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
  }

  export type TeamPickUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput> | TeamPickCreateWithoutTeamInput[] | TeamPickUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamPickCreateOrConnectWithoutTeamInput | TeamPickCreateOrConnectWithoutTeamInput[]
    upsert?: TeamPickUpsertWithWhereUniqueWithoutTeamInput | TeamPickUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamPickCreateManyTeamInputEnvelope
    set?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    disconnect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    delete?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    connect?: TeamPickWhereUniqueInput | TeamPickWhereUniqueInput[]
    update?: TeamPickUpdateWithWhereUniqueWithoutTeamInput | TeamPickUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamPickUpdateManyWithWhereWithoutTeamInput | TeamPickUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamPickScalarWhereInput | TeamPickScalarWhereInput[]
  }

  export type TeamCreateNestedOneWithoutPicksInput = {
    create?: XOR<TeamCreateWithoutPicksInput, TeamUncheckedCreateWithoutPicksInput>
    connectOrCreate?: TeamCreateOrConnectWithoutPicksInput
    connect?: TeamWhereUniqueInput
  }

  export type EnumTeamRoleFieldUpdateOperationsInput = {
    set?: $Enums.TeamRole
  }

  export type TeamUpdateOneRequiredWithoutPicksNestedInput = {
    create?: XOR<TeamCreateWithoutPicksInput, TeamUncheckedCreateWithoutPicksInput>
    connectOrCreate?: TeamCreateOrConnectWithoutPicksInput
    upsert?: TeamUpsertWithoutPicksInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutPicksInput, TeamUpdateWithoutPicksInput>, TeamUncheckedUpdateWithoutPicksInput>
  }

  export type ContestTokenCreateNestedManyWithoutContestInput = {
    create?: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput> | ContestTokenCreateWithoutContestInput[] | ContestTokenUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutContestInput | ContestTokenCreateOrConnectWithoutContestInput[]
    createMany?: ContestTokenCreateManyContestInputEnvelope
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
  }

  export type ContestEntryCreateNestedManyWithoutContestInput = {
    create?: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput> | ContestEntryCreateWithoutContestInput[] | ContestEntryUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutContestInput | ContestEntryCreateOrConnectWithoutContestInput[]
    createMany?: ContestEntryCreateManyContestInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type ContestTokenUncheckedCreateNestedManyWithoutContestInput = {
    create?: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput> | ContestTokenCreateWithoutContestInput[] | ContestTokenUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutContestInput | ContestTokenCreateOrConnectWithoutContestInput[]
    createMany?: ContestTokenCreateManyContestInputEnvelope
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
  }

  export type ContestEntryUncheckedCreateNestedManyWithoutContestInput = {
    create?: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput> | ContestEntryCreateWithoutContestInput[] | ContestEntryUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutContestInput | ContestEntryCreateOrConnectWithoutContestInput[]
    createMany?: ContestEntryCreateManyContestInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type EnumContestStatusFieldUpdateOperationsInput = {
    set?: $Enums.ContestStatus
  }

  export type ContestTokenUpdateManyWithoutContestNestedInput = {
    create?: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput> | ContestTokenCreateWithoutContestInput[] | ContestTokenUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutContestInput | ContestTokenCreateOrConnectWithoutContestInput[]
    upsert?: ContestTokenUpsertWithWhereUniqueWithoutContestInput | ContestTokenUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: ContestTokenCreateManyContestInputEnvelope
    set?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    disconnect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    delete?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    update?: ContestTokenUpdateWithWhereUniqueWithoutContestInput | ContestTokenUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: ContestTokenUpdateManyWithWhereWithoutContestInput | ContestTokenUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
  }

  export type ContestEntryUpdateManyWithoutContestNestedInput = {
    create?: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput> | ContestEntryCreateWithoutContestInput[] | ContestEntryUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutContestInput | ContestEntryCreateOrConnectWithoutContestInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutContestInput | ContestEntryUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: ContestEntryCreateManyContestInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutContestInput | ContestEntryUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutContestInput | ContestEntryUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
  }

  export type ContestTokenUncheckedUpdateManyWithoutContestNestedInput = {
    create?: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput> | ContestTokenCreateWithoutContestInput[] | ContestTokenUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutContestInput | ContestTokenCreateOrConnectWithoutContestInput[]
    upsert?: ContestTokenUpsertWithWhereUniqueWithoutContestInput | ContestTokenUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: ContestTokenCreateManyContestInputEnvelope
    set?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    disconnect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    delete?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    update?: ContestTokenUpdateWithWhereUniqueWithoutContestInput | ContestTokenUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: ContestTokenUpdateManyWithWhereWithoutContestInput | ContestTokenUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
  }

  export type ContestEntryUncheckedUpdateManyWithoutContestNestedInput = {
    create?: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput> | ContestEntryCreateWithoutContestInput[] | ContestEntryUncheckedCreateWithoutContestInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutContestInput | ContestEntryCreateOrConnectWithoutContestInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutContestInput | ContestEntryUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: ContestEntryCreateManyContestInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutContestInput | ContestEntryUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutContestInput | ContestEntryUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
  }

  export type ContestCreateNestedOneWithoutContestTokensInput = {
    create?: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestTokensInput
    connect?: ContestWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ContestUpdateOneRequiredWithoutContestTokensNestedInput = {
    create?: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestTokensInput
    upsert?: ContestUpsertWithoutContestTokensInput
    connect?: ContestWhereUniqueInput
    update?: XOR<XOR<ContestUpdateToOneWithWhereWithoutContestTokensInput, ContestUpdateWithoutContestTokensInput>, ContestUncheckedUpdateWithoutContestTokensInput>
  }

  export type TeamCreateNestedOneWithoutContestEntriesInput = {
    create?: XOR<TeamCreateWithoutContestEntriesInput, TeamUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutContestEntriesInput
    connect?: TeamWhereUniqueInput
  }

  export type ContestCreateNestedOneWithoutContestEntriesInput = {
    create?: XOR<ContestCreateWithoutContestEntriesInput, ContestUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestEntriesInput
    connect?: ContestWhereUniqueInput
  }

  export type TeamUpdateOneRequiredWithoutContestEntriesNestedInput = {
    create?: XOR<TeamCreateWithoutContestEntriesInput, TeamUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: TeamCreateOrConnectWithoutContestEntriesInput
    upsert?: TeamUpsertWithoutContestEntriesInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutContestEntriesInput, TeamUpdateWithoutContestEntriesInput>, TeamUncheckedUpdateWithoutContestEntriesInput>
  }

  export type ContestUpdateOneRequiredWithoutContestEntriesNestedInput = {
    create?: XOR<ContestCreateWithoutContestEntriesInput, ContestUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestEntriesInput
    upsert?: ContestUpsertWithoutContestEntriesInput
    connect?: ContestWhereUniqueInput
    update?: XOR<XOR<ContestUpdateToOneWithWhereWithoutContestEntriesInput, ContestUpdateWithoutContestEntriesInput>, ContestUncheckedUpdateWithoutContestEntriesInput>
  }

  export type UserCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTransactionsInput
    connect?: UserWhereUniqueInput
  }

  export type TeamCreateNestedOneWithoutTransactionInput = {
    create?: XOR<TeamCreateWithoutTransactionInput, TeamUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: TeamCreateOrConnectWithoutTransactionInput
    connect?: TeamWhereUniqueInput
  }

  export type EnumTransactionStatusFieldUpdateOperationsInput = {
    set?: $Enums.TransactionStatus
  }

  export type UserUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTransactionsInput
    upsert?: UserUpsertWithoutTransactionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTransactionsInput, UserUpdateWithoutTransactionsInput>, UserUncheckedUpdateWithoutTransactionsInput>
  }

  export type TeamUpdateOneRequiredWithoutTransactionNestedInput = {
    create?: XOR<TeamCreateWithoutTransactionInput, TeamUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: TeamCreateOrConnectWithoutTransactionInput
    upsert?: TeamUpsertWithoutTransactionInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutTransactionInput, TeamUpdateWithoutTransactionInput>, TeamUncheckedUpdateWithoutTransactionInput>
  }

  export type UserCreateNestedOneWithoutCreatedRunsInput = {
    create?: XOR<UserCreateWithoutCreatedRunsInput, UserUncheckedCreateWithoutCreatedRunsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedRunsInput
    connect?: UserWhereUniqueInput
  }

  export type RunPaymentCreateNestedManyWithoutRunInput = {
    create?: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput> | RunPaymentCreateWithoutRunInput[] | RunPaymentUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunInput | RunPaymentCreateOrConnectWithoutRunInput[]
    createMany?: RunPaymentCreateManyRunInputEnvelope
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
  }

  export type RunTokenCreateNestedManyWithoutRunInput = {
    create?: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput> | RunTokenCreateWithoutRunInput[] | RunTokenUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunTokenCreateOrConnectWithoutRunInput | RunTokenCreateOrConnectWithoutRunInput[]
    createMany?: RunTokenCreateManyRunInputEnvelope
    connect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
  }

  export type RunEntryCreateNestedManyWithoutRunInput = {
    create?: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput> | RunEntryCreateWithoutRunInput[] | RunEntryUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutRunInput | RunEntryCreateOrConnectWithoutRunInput[]
    createMany?: RunEntryCreateManyRunInputEnvelope
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
  }

  export type RunPaymentUncheckedCreateNestedManyWithoutRunInput = {
    create?: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput> | RunPaymentCreateWithoutRunInput[] | RunPaymentUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunInput | RunPaymentCreateOrConnectWithoutRunInput[]
    createMany?: RunPaymentCreateManyRunInputEnvelope
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
  }

  export type RunTokenUncheckedCreateNestedManyWithoutRunInput = {
    create?: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput> | RunTokenCreateWithoutRunInput[] | RunTokenUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunTokenCreateOrConnectWithoutRunInput | RunTokenCreateOrConnectWithoutRunInput[]
    createMany?: RunTokenCreateManyRunInputEnvelope
    connect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
  }

  export type RunEntryUncheckedCreateNestedManyWithoutRunInput = {
    create?: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput> | RunEntryCreateWithoutRunInput[] | RunEntryUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutRunInput | RunEntryCreateOrConnectWithoutRunInput[]
    createMany?: RunEntryCreateManyRunInputEnvelope
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
  }

  export type EnumRunFormatFieldUpdateOperationsInput = {
    set?: $Enums.RunFormat
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumRunThemeFieldUpdateOperationsInput = {
    set?: $Enums.RunTheme
  }

  export type UserUpdateOneWithoutCreatedRunsNestedInput = {
    create?: XOR<UserCreateWithoutCreatedRunsInput, UserUncheckedCreateWithoutCreatedRunsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedRunsInput
    upsert?: UserUpsertWithoutCreatedRunsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCreatedRunsInput, UserUpdateWithoutCreatedRunsInput>, UserUncheckedUpdateWithoutCreatedRunsInput>
  }

  export type RunPaymentUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput> | RunPaymentCreateWithoutRunInput[] | RunPaymentUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunInput | RunPaymentCreateOrConnectWithoutRunInput[]
    upsert?: RunPaymentUpsertWithWhereUniqueWithoutRunInput | RunPaymentUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunPaymentCreateManyRunInputEnvelope
    set?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    disconnect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    delete?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    update?: RunPaymentUpdateWithWhereUniqueWithoutRunInput | RunPaymentUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunPaymentUpdateManyWithWhereWithoutRunInput | RunPaymentUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
  }

  export type RunTokenUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput> | RunTokenCreateWithoutRunInput[] | RunTokenUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunTokenCreateOrConnectWithoutRunInput | RunTokenCreateOrConnectWithoutRunInput[]
    upsert?: RunTokenUpsertWithWhereUniqueWithoutRunInput | RunTokenUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunTokenCreateManyRunInputEnvelope
    set?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    disconnect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    delete?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    connect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    update?: RunTokenUpdateWithWhereUniqueWithoutRunInput | RunTokenUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunTokenUpdateManyWithWhereWithoutRunInput | RunTokenUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunTokenScalarWhereInput | RunTokenScalarWhereInput[]
  }

  export type RunEntryUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput> | RunEntryCreateWithoutRunInput[] | RunEntryUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutRunInput | RunEntryCreateOrConnectWithoutRunInput[]
    upsert?: RunEntryUpsertWithWhereUniqueWithoutRunInput | RunEntryUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunEntryCreateManyRunInputEnvelope
    set?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    disconnect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    delete?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    update?: RunEntryUpdateWithWhereUniqueWithoutRunInput | RunEntryUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunEntryUpdateManyWithWhereWithoutRunInput | RunEntryUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
  }

  export type RunPaymentUncheckedUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput> | RunPaymentCreateWithoutRunInput[] | RunPaymentUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunInput | RunPaymentCreateOrConnectWithoutRunInput[]
    upsert?: RunPaymentUpsertWithWhereUniqueWithoutRunInput | RunPaymentUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunPaymentCreateManyRunInputEnvelope
    set?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    disconnect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    delete?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    connect?: RunPaymentWhereUniqueInput | RunPaymentWhereUniqueInput[]
    update?: RunPaymentUpdateWithWhereUniqueWithoutRunInput | RunPaymentUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunPaymentUpdateManyWithWhereWithoutRunInput | RunPaymentUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
  }

  export type RunTokenUncheckedUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput> | RunTokenCreateWithoutRunInput[] | RunTokenUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunTokenCreateOrConnectWithoutRunInput | RunTokenCreateOrConnectWithoutRunInput[]
    upsert?: RunTokenUpsertWithWhereUniqueWithoutRunInput | RunTokenUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunTokenCreateManyRunInputEnvelope
    set?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    disconnect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    delete?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    connect?: RunTokenWhereUniqueInput | RunTokenWhereUniqueInput[]
    update?: RunTokenUpdateWithWhereUniqueWithoutRunInput | RunTokenUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunTokenUpdateManyWithWhereWithoutRunInput | RunTokenUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunTokenScalarWhereInput | RunTokenScalarWhereInput[]
  }

  export type RunEntryUncheckedUpdateManyWithoutRunNestedInput = {
    create?: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput> | RunEntryCreateWithoutRunInput[] | RunEntryUncheckedCreateWithoutRunInput[]
    connectOrCreate?: RunEntryCreateOrConnectWithoutRunInput | RunEntryCreateOrConnectWithoutRunInput[]
    upsert?: RunEntryUpsertWithWhereUniqueWithoutRunInput | RunEntryUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: RunEntryCreateManyRunInputEnvelope
    set?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    disconnect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    delete?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    connect?: RunEntryWhereUniqueInput | RunEntryWhereUniqueInput[]
    update?: RunEntryUpdateWithWhereUniqueWithoutRunInput | RunEntryUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: RunEntryUpdateManyWithWhereWithoutRunInput | RunEntryUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
  }

  export type RunCreateNestedOneWithoutTokensInput = {
    create?: XOR<RunCreateWithoutTokensInput, RunUncheckedCreateWithoutTokensInput>
    connectOrCreate?: RunCreateOrConnectWithoutTokensInput
    connect?: RunWhereUniqueInput
  }

  export type RunPickCreateNestedManyWithoutRunTokenInput = {
    create?: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput> | RunPickCreateWithoutRunTokenInput[] | RunPickUncheckedCreateWithoutRunTokenInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutRunTokenInput | RunPickCreateOrConnectWithoutRunTokenInput[]
    createMany?: RunPickCreateManyRunTokenInputEnvelope
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
  }

  export type RunPickUncheckedCreateNestedManyWithoutRunTokenInput = {
    create?: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput> | RunPickCreateWithoutRunTokenInput[] | RunPickUncheckedCreateWithoutRunTokenInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutRunTokenInput | RunPickCreateOrConnectWithoutRunTokenInput[]
    createMany?: RunPickCreateManyRunTokenInputEnvelope
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
  }

  export type EnumRunTokenSourceFieldUpdateOperationsInput = {
    set?: $Enums.RunTokenSource
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RunUpdateOneRequiredWithoutTokensNestedInput = {
    create?: XOR<RunCreateWithoutTokensInput, RunUncheckedCreateWithoutTokensInput>
    connectOrCreate?: RunCreateOrConnectWithoutTokensInput
    upsert?: RunUpsertWithoutTokensInput
    connect?: RunWhereUniqueInput
    update?: XOR<XOR<RunUpdateToOneWithWhereWithoutTokensInput, RunUpdateWithoutTokensInput>, RunUncheckedUpdateWithoutTokensInput>
  }

  export type RunPickUpdateManyWithoutRunTokenNestedInput = {
    create?: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput> | RunPickCreateWithoutRunTokenInput[] | RunPickUncheckedCreateWithoutRunTokenInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutRunTokenInput | RunPickCreateOrConnectWithoutRunTokenInput[]
    upsert?: RunPickUpsertWithWhereUniqueWithoutRunTokenInput | RunPickUpsertWithWhereUniqueWithoutRunTokenInput[]
    createMany?: RunPickCreateManyRunTokenInputEnvelope
    set?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    disconnect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    delete?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    update?: RunPickUpdateWithWhereUniqueWithoutRunTokenInput | RunPickUpdateWithWhereUniqueWithoutRunTokenInput[]
    updateMany?: RunPickUpdateManyWithWhereWithoutRunTokenInput | RunPickUpdateManyWithWhereWithoutRunTokenInput[]
    deleteMany?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
  }

  export type RunPickUncheckedUpdateManyWithoutRunTokenNestedInput = {
    create?: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput> | RunPickCreateWithoutRunTokenInput[] | RunPickUncheckedCreateWithoutRunTokenInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutRunTokenInput | RunPickCreateOrConnectWithoutRunTokenInput[]
    upsert?: RunPickUpsertWithWhereUniqueWithoutRunTokenInput | RunPickUpsertWithWhereUniqueWithoutRunTokenInput[]
    createMany?: RunPickCreateManyRunTokenInputEnvelope
    set?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    disconnect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    delete?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    update?: RunPickUpdateWithWhereUniqueWithoutRunTokenInput | RunPickUpdateWithWhereUniqueWithoutRunTokenInput[]
    updateMany?: RunPickUpdateManyWithWhereWithoutRunTokenInput | RunPickUpdateManyWithWhereWithoutRunTokenInput[]
    deleteMany?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
  }

  export type RunCreateNestedOneWithoutEntriesInput = {
    create?: XOR<RunCreateWithoutEntriesInput, RunUncheckedCreateWithoutEntriesInput>
    connectOrCreate?: RunCreateOrConnectWithoutEntriesInput
    connect?: RunWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutRunEntriesInput = {
    create?: XOR<UserCreateWithoutRunEntriesInput, UserUncheckedCreateWithoutRunEntriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRunEntriesInput
    connect?: UserWhereUniqueInput
  }

  export type RunPickCreateNestedManyWithoutEntryInput = {
    create?: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput> | RunPickCreateWithoutEntryInput[] | RunPickUncheckedCreateWithoutEntryInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutEntryInput | RunPickCreateOrConnectWithoutEntryInput[]
    createMany?: RunPickCreateManyEntryInputEnvelope
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
  }

  export type RunPaymentCreateNestedOneWithoutRunEntryInput = {
    create?: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunEntryInput
    connect?: RunPaymentWhereUniqueInput
  }

  export type RunPickUncheckedCreateNestedManyWithoutEntryInput = {
    create?: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput> | RunPickCreateWithoutEntryInput[] | RunPickUncheckedCreateWithoutEntryInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutEntryInput | RunPickCreateOrConnectWithoutEntryInput[]
    createMany?: RunPickCreateManyEntryInputEnvelope
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
  }

  export type RunPaymentUncheckedCreateNestedOneWithoutRunEntryInput = {
    create?: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunEntryInput
    connect?: RunPaymentWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RunUpdateOneRequiredWithoutEntriesNestedInput = {
    create?: XOR<RunCreateWithoutEntriesInput, RunUncheckedCreateWithoutEntriesInput>
    connectOrCreate?: RunCreateOrConnectWithoutEntriesInput
    upsert?: RunUpsertWithoutEntriesInput
    connect?: RunWhereUniqueInput
    update?: XOR<XOR<RunUpdateToOneWithWhereWithoutEntriesInput, RunUpdateWithoutEntriesInput>, RunUncheckedUpdateWithoutEntriesInput>
  }

  export type UserUpdateOneWithoutRunEntriesNestedInput = {
    create?: XOR<UserCreateWithoutRunEntriesInput, UserUncheckedCreateWithoutRunEntriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRunEntriesInput
    upsert?: UserUpsertWithoutRunEntriesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRunEntriesInput, UserUpdateWithoutRunEntriesInput>, UserUncheckedUpdateWithoutRunEntriesInput>
  }

  export type RunPickUpdateManyWithoutEntryNestedInput = {
    create?: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput> | RunPickCreateWithoutEntryInput[] | RunPickUncheckedCreateWithoutEntryInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutEntryInput | RunPickCreateOrConnectWithoutEntryInput[]
    upsert?: RunPickUpsertWithWhereUniqueWithoutEntryInput | RunPickUpsertWithWhereUniqueWithoutEntryInput[]
    createMany?: RunPickCreateManyEntryInputEnvelope
    set?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    disconnect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    delete?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    update?: RunPickUpdateWithWhereUniqueWithoutEntryInput | RunPickUpdateWithWhereUniqueWithoutEntryInput[]
    updateMany?: RunPickUpdateManyWithWhereWithoutEntryInput | RunPickUpdateManyWithWhereWithoutEntryInput[]
    deleteMany?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
  }

  export type RunPaymentUpdateOneWithoutRunEntryNestedInput = {
    create?: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunEntryInput
    upsert?: RunPaymentUpsertWithoutRunEntryInput
    disconnect?: RunPaymentWhereInput | boolean
    delete?: RunPaymentWhereInput | boolean
    connect?: RunPaymentWhereUniqueInput
    update?: XOR<XOR<RunPaymentUpdateToOneWithWhereWithoutRunEntryInput, RunPaymentUpdateWithoutRunEntryInput>, RunPaymentUncheckedUpdateWithoutRunEntryInput>
  }

  export type RunPickUncheckedUpdateManyWithoutEntryNestedInput = {
    create?: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput> | RunPickCreateWithoutEntryInput[] | RunPickUncheckedCreateWithoutEntryInput[]
    connectOrCreate?: RunPickCreateOrConnectWithoutEntryInput | RunPickCreateOrConnectWithoutEntryInput[]
    upsert?: RunPickUpsertWithWhereUniqueWithoutEntryInput | RunPickUpsertWithWhereUniqueWithoutEntryInput[]
    createMany?: RunPickCreateManyEntryInputEnvelope
    set?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    disconnect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    delete?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    connect?: RunPickWhereUniqueInput | RunPickWhereUniqueInput[]
    update?: RunPickUpdateWithWhereUniqueWithoutEntryInput | RunPickUpdateWithWhereUniqueWithoutEntryInput[]
    updateMany?: RunPickUpdateManyWithWhereWithoutEntryInput | RunPickUpdateManyWithWhereWithoutEntryInput[]
    deleteMany?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
  }

  export type RunPaymentUncheckedUpdateOneWithoutRunEntryNestedInput = {
    create?: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
    connectOrCreate?: RunPaymentCreateOrConnectWithoutRunEntryInput
    upsert?: RunPaymentUpsertWithoutRunEntryInput
    disconnect?: RunPaymentWhereInput | boolean
    delete?: RunPaymentWhereInput | boolean
    connect?: RunPaymentWhereUniqueInput
    update?: XOR<XOR<RunPaymentUpdateToOneWithWhereWithoutRunEntryInput, RunPaymentUpdateWithoutRunEntryInput>, RunPaymentUncheckedUpdateWithoutRunEntryInput>
  }

  export type RunEntryCreateNestedOneWithoutPicksInput = {
    create?: XOR<RunEntryCreateWithoutPicksInput, RunEntryUncheckedCreateWithoutPicksInput>
    connectOrCreate?: RunEntryCreateOrConnectWithoutPicksInput
    connect?: RunEntryWhereUniqueInput
  }

  export type RunTokenCreateNestedOneWithoutPicksInput = {
    create?: XOR<RunTokenCreateWithoutPicksInput, RunTokenUncheckedCreateWithoutPicksInput>
    connectOrCreate?: RunTokenCreateOrConnectWithoutPicksInput
    connect?: RunTokenWhereUniqueInput
  }

  export type EnumRunPickRoleFieldUpdateOperationsInput = {
    set?: $Enums.RunPickRole
  }

  export type NullableEnumRunPickEndFieldUpdateOperationsInput = {
    set?: $Enums.RunPickEnd | null
  }

  export type RunEntryUpdateOneRequiredWithoutPicksNestedInput = {
    create?: XOR<RunEntryCreateWithoutPicksInput, RunEntryUncheckedCreateWithoutPicksInput>
    connectOrCreate?: RunEntryCreateOrConnectWithoutPicksInput
    upsert?: RunEntryUpsertWithoutPicksInput
    connect?: RunEntryWhereUniqueInput
    update?: XOR<XOR<RunEntryUpdateToOneWithWhereWithoutPicksInput, RunEntryUpdateWithoutPicksInput>, RunEntryUncheckedUpdateWithoutPicksInput>
  }

  export type RunTokenUpdateOneRequiredWithoutPicksNestedInput = {
    create?: XOR<RunTokenCreateWithoutPicksInput, RunTokenUncheckedCreateWithoutPicksInput>
    connectOrCreate?: RunTokenCreateOrConnectWithoutPicksInput
    upsert?: RunTokenUpsertWithoutPicksInput
    connect?: RunTokenWhereUniqueInput
    update?: XOR<XOR<RunTokenUpdateToOneWithWhereWithoutPicksInput, RunTokenUpdateWithoutPicksInput>, RunTokenUncheckedUpdateWithoutPicksInput>
  }

  export type UserCreateNestedOneWithoutRunPaymentsInput = {
    create?: XOR<UserCreateWithoutRunPaymentsInput, UserUncheckedCreateWithoutRunPaymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutRunPaymentsInput
    connect?: UserWhereUniqueInput
  }

  export type RunCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<RunCreateWithoutPaymentsInput, RunUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: RunCreateOrConnectWithoutPaymentsInput
    connect?: RunWhereUniqueInput
  }

  export type RunEntryCreateNestedOneWithoutPaymentInput = {
    create?: XOR<RunEntryCreateWithoutPaymentInput, RunEntryUncheckedCreateWithoutPaymentInput>
    connectOrCreate?: RunEntryCreateOrConnectWithoutPaymentInput
    connect?: RunEntryWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutRunPaymentsNestedInput = {
    create?: XOR<UserCreateWithoutRunPaymentsInput, UserUncheckedCreateWithoutRunPaymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutRunPaymentsInput
    upsert?: UserUpsertWithoutRunPaymentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRunPaymentsInput, UserUpdateWithoutRunPaymentsInput>, UserUncheckedUpdateWithoutRunPaymentsInput>
  }

  export type RunUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<RunCreateWithoutPaymentsInput, RunUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: RunCreateOrConnectWithoutPaymentsInput
    upsert?: RunUpsertWithoutPaymentsInput
    connect?: RunWhereUniqueInput
    update?: XOR<XOR<RunUpdateToOneWithWhereWithoutPaymentsInput, RunUpdateWithoutPaymentsInput>, RunUncheckedUpdateWithoutPaymentsInput>
  }

  export type RunEntryUpdateOneWithoutPaymentNestedInput = {
    create?: XOR<RunEntryCreateWithoutPaymentInput, RunEntryUncheckedCreateWithoutPaymentInput>
    connectOrCreate?: RunEntryCreateOrConnectWithoutPaymentInput
    upsert?: RunEntryUpsertWithoutPaymentInput
    disconnect?: RunEntryWhereInput | boolean
    delete?: RunEntryWhereInput | boolean
    connect?: RunEntryWhereUniqueInput
    update?: XOR<XOR<RunEntryUpdateToOneWithWhereWithoutPaymentInput, RunEntryUpdateWithoutPaymentInput>, RunEntryUncheckedUpdateWithoutPaymentInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumContestFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatFilter<$PrismaModel> | $Enums.ContestFormat
  }

  export type NestedEnumContestFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatWithAggregatesFilter<$PrismaModel> | $Enums.ContestFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestFormatFilter<$PrismaModel>
    _max?: NestedEnumContestFormatFilter<$PrismaModel>
  }

  export type NestedEnumTeamRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.TeamRole | EnumTeamRoleFieldRefInput<$PrismaModel>
    in?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumTeamRoleFilter<$PrismaModel> | $Enums.TeamRole
  }

  export type NestedEnumTeamRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TeamRole | EnumTeamRoleFieldRefInput<$PrismaModel>
    in?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.TeamRole[] | ListEnumTeamRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumTeamRoleWithAggregatesFilter<$PrismaModel> | $Enums.TeamRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTeamRoleFilter<$PrismaModel>
    _max?: NestedEnumTeamRoleFilter<$PrismaModel>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedEnumContestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusFilter<$PrismaModel> | $Enums.ContestStatus
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedEnumContestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestStatusFilter<$PrismaModel>
    _max?: NestedEnumContestStatusFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusFilter<$PrismaModel> | $Enums.TransactionStatus
  }

  export type NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumTransactionStatusFilter<$PrismaModel>
  }

  export type NestedEnumRunFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.RunFormat | EnumRunFormatFieldRefInput<$PrismaModel>
    in?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumRunFormatFilter<$PrismaModel> | $Enums.RunFormat
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedEnumRunThemeFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTheme | EnumRunThemeFieldRefInput<$PrismaModel>
    in?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    not?: NestedEnumRunThemeFilter<$PrismaModel> | $Enums.RunTheme
  }

  export type NestedEnumRunFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunFormat | EnumRunFormatFieldRefInput<$PrismaModel>
    in?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunFormat[] | ListEnumRunFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumRunFormatWithAggregatesFilter<$PrismaModel> | $Enums.RunFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunFormatFilter<$PrismaModel>
    _max?: NestedEnumRunFormatFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumRunThemeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTheme | EnumRunThemeFieldRefInput<$PrismaModel>
    in?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTheme[] | ListEnumRunThemeFieldRefInput<$PrismaModel>
    not?: NestedEnumRunThemeWithAggregatesFilter<$PrismaModel> | $Enums.RunTheme
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunThemeFilter<$PrismaModel>
    _max?: NestedEnumRunThemeFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumRunTokenSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTokenSource | EnumRunTokenSourceFieldRefInput<$PrismaModel>
    in?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumRunTokenSourceFilter<$PrismaModel> | $Enums.RunTokenSource
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumRunTokenSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunTokenSource | EnumRunTokenSourceFieldRefInput<$PrismaModel>
    in?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunTokenSource[] | ListEnumRunTokenSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumRunTokenSourceWithAggregatesFilter<$PrismaModel> | $Enums.RunTokenSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunTokenSourceFilter<$PrismaModel>
    _max?: NestedEnumRunTokenSourceFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedEnumRunPickRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickRole | EnumRunPickRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRunPickRoleFilter<$PrismaModel> | $Enums.RunPickRole
  }

  export type NestedEnumRunPickEndNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickEnd | EnumRunPickEndFieldRefInput<$PrismaModel> | null
    in?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRunPickEndNullableFilter<$PrismaModel> | $Enums.RunPickEnd | null
  }

  export type NestedEnumRunPickRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickRole | EnumRunPickRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RunPickRole[] | ListEnumRunPickRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRunPickRoleWithAggregatesFilter<$PrismaModel> | $Enums.RunPickRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRunPickRoleFilter<$PrismaModel>
    _max?: NestedEnumRunPickRoleFilter<$PrismaModel>
  }

  export type NestedEnumRunPickEndNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RunPickEnd | EnumRunPickEndFieldRefInput<$PrismaModel> | null
    in?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RunPickEnd[] | ListEnumRunPickEndFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRunPickEndNullableWithAggregatesFilter<$PrismaModel> | $Enums.RunPickEnd | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumRunPickEndNullableFilter<$PrismaModel>
    _max?: NestedEnumRunPickEndNullableFilter<$PrismaModel>
  }

  export type TeamCreateWithoutUserInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
    picks?: TeamPickCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
    picks?: TeamPickUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutUserInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput>
  }

  export type TeamCreateManyUserInputEnvelope = {
    data: TeamCreateManyUserInput | TeamCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TransactionCreateWithoutUserInput = {
    id?: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team: TeamCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutUserInput = {
    id?: string
    teamId: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateOrConnectWithoutUserInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput>
  }

  export type TransactionCreateManyUserInputEnvelope = {
    data: TransactionCreateManyUserInput | TransactionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RunEntryCreateWithoutUserInput = {
    id?: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    run: RunCreateNestedOneWithoutEntriesInput
    picks?: RunPickCreateNestedManyWithoutEntryInput
    payment?: RunPaymentCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryUncheckedCreateWithoutUserInput = {
    id?: string
    runId: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutEntryInput
    payment?: RunPaymentUncheckedCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryCreateOrConnectWithoutUserInput = {
    where: RunEntryWhereUniqueInput
    create: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput>
  }

  export type RunEntryCreateManyUserInputEnvelope = {
    data: RunEntryCreateManyUserInput | RunEntryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RunPaymentCreateWithoutUserInput = {
    id?: string
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    run: RunCreateNestedOneWithoutPaymentsInput
    runEntry?: RunEntryCreateNestedOneWithoutPaymentInput
  }

  export type RunPaymentUncheckedCreateWithoutUserInput = {
    id?: string
    runId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentCreateOrConnectWithoutUserInput = {
    where: RunPaymentWhereUniqueInput
    create: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput>
  }

  export type RunPaymentCreateManyUserInputEnvelope = {
    data: RunPaymentCreateManyUserInput | RunPaymentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RunCreateWithoutCreatedByInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: RunPaymentCreateNestedManyWithoutRunInput
    tokens?: RunTokenCreateNestedManyWithoutRunInput
    entries?: RunEntryCreateNestedManyWithoutRunInput
  }

  export type RunUncheckedCreateWithoutCreatedByInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: RunPaymentUncheckedCreateNestedManyWithoutRunInput
    tokens?: RunTokenUncheckedCreateNestedManyWithoutRunInput
    entries?: RunEntryUncheckedCreateNestedManyWithoutRunInput
  }

  export type RunCreateOrConnectWithoutCreatedByInput = {
    where: RunWhereUniqueInput
    create: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput>
  }

  export type RunCreateManyCreatedByInputEnvelope = {
    data: RunCreateManyCreatedByInput | RunCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type TeamUpsertWithWhereUniqueWithoutUserInput = {
    where: TeamWhereUniqueInput
    update: XOR<TeamUpdateWithoutUserInput, TeamUncheckedUpdateWithoutUserInput>
    create: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput>
  }

  export type TeamUpdateWithWhereUniqueWithoutUserInput = {
    where: TeamWhereUniqueInput
    data: XOR<TeamUpdateWithoutUserInput, TeamUncheckedUpdateWithoutUserInput>
  }

  export type TeamUpdateManyWithWhereWithoutUserInput = {
    where: TeamScalarWhereInput
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyWithoutUserInput>
  }

  export type TeamScalarWhereInput = {
    AND?: TeamScalarWhereInput | TeamScalarWhereInput[]
    OR?: TeamScalarWhereInput[]
    NOT?: TeamScalarWhereInput | TeamScalarWhereInput[]
    id?: StringFilter<"Team"> | string
    name?: StringFilter<"Team"> | string
    userId?: StringFilter<"Team"> | string
    coinGeckoIds?: StringNullableListFilter<"Team">
    format?: EnumContestFormatFilter<"Team"> | $Enums.ContestFormat
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
  }

  export type TransactionUpsertWithWhereUniqueWithoutUserInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutUserInput, TransactionUncheckedUpdateWithoutUserInput>
    create: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutUserInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutUserInput, TransactionUncheckedUpdateWithoutUserInput>
  }

  export type TransactionUpdateManyWithWhereWithoutUserInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutUserInput>
  }

  export type TransactionScalarWhereInput = {
    AND?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    OR?: TransactionScalarWhereInput[]
    NOT?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    id?: StringFilter<"Transaction"> | string
    userId?: StringFilter<"Transaction"> | string
    teamId?: StringFilter<"Transaction"> | string
    lamports?: BigIntFilter<"Transaction"> | bigint | number
    signature?: StringFilter<"Transaction"> | string
    status?: EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
  }

  export type RunEntryUpsertWithWhereUniqueWithoutUserInput = {
    where: RunEntryWhereUniqueInput
    update: XOR<RunEntryUpdateWithoutUserInput, RunEntryUncheckedUpdateWithoutUserInput>
    create: XOR<RunEntryCreateWithoutUserInput, RunEntryUncheckedCreateWithoutUserInput>
  }

  export type RunEntryUpdateWithWhereUniqueWithoutUserInput = {
    where: RunEntryWhereUniqueInput
    data: XOR<RunEntryUpdateWithoutUserInput, RunEntryUncheckedUpdateWithoutUserInput>
  }

  export type RunEntryUpdateManyWithWhereWithoutUserInput = {
    where: RunEntryScalarWhereInput
    data: XOR<RunEntryUpdateManyMutationInput, RunEntryUncheckedUpdateManyWithoutUserInput>
  }

  export type RunEntryScalarWhereInput = {
    AND?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
    OR?: RunEntryScalarWhereInput[]
    NOT?: RunEntryScalarWhereInput | RunEntryScalarWhereInput[]
    id?: StringFilter<"RunEntry"> | string
    runId?: StringFilter<"RunEntry"> | string
    userId?: StringNullableFilter<"RunEntry"> | string | null
    isBot?: BoolFilter<"RunEntry"> | boolean
    displayName?: StringFilter<"RunEntry"> | string
    finalScore?: FloatNullableFilter<"RunEntry"> | number | null
    finalRank?: IntNullableFilter<"RunEntry"> | number | null
    createdAt?: DateTimeFilter<"RunEntry"> | Date | string
    updatedAt?: DateTimeFilter<"RunEntry"> | Date | string
  }

  export type RunPaymentUpsertWithWhereUniqueWithoutUserInput = {
    where: RunPaymentWhereUniqueInput
    update: XOR<RunPaymentUpdateWithoutUserInput, RunPaymentUncheckedUpdateWithoutUserInput>
    create: XOR<RunPaymentCreateWithoutUserInput, RunPaymentUncheckedCreateWithoutUserInput>
  }

  export type RunPaymentUpdateWithWhereUniqueWithoutUserInput = {
    where: RunPaymentWhereUniqueInput
    data: XOR<RunPaymentUpdateWithoutUserInput, RunPaymentUncheckedUpdateWithoutUserInput>
  }

  export type RunPaymentUpdateManyWithWhereWithoutUserInput = {
    where: RunPaymentScalarWhereInput
    data: XOR<RunPaymentUpdateManyMutationInput, RunPaymentUncheckedUpdateManyWithoutUserInput>
  }

  export type RunPaymentScalarWhereInput = {
    AND?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
    OR?: RunPaymentScalarWhereInput[]
    NOT?: RunPaymentScalarWhereInput | RunPaymentScalarWhereInput[]
    id?: StringFilter<"RunPayment"> | string
    userId?: StringFilter<"RunPayment"> | string
    runId?: StringFilter<"RunPayment"> | string
    runEntryId?: StringNullableFilter<"RunPayment"> | string | null
    amountUsd?: DecimalFilter<"RunPayment"> | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFilter<"RunPayment"> | bigint | number
    signature?: StringFilter<"RunPayment"> | string
    status?: EnumTransactionStatusFilter<"RunPayment"> | $Enums.TransactionStatus
    confirmationTimeStamp?: DateTimeNullableFilter<"RunPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"RunPayment"> | Date | string
    updatedAt?: DateTimeFilter<"RunPayment"> | Date | string
  }

  export type RunUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: RunWhereUniqueInput
    update: XOR<RunUpdateWithoutCreatedByInput, RunUncheckedUpdateWithoutCreatedByInput>
    create: XOR<RunCreateWithoutCreatedByInput, RunUncheckedCreateWithoutCreatedByInput>
  }

  export type RunUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: RunWhereUniqueInput
    data: XOR<RunUpdateWithoutCreatedByInput, RunUncheckedUpdateWithoutCreatedByInput>
  }

  export type RunUpdateManyWithWhereWithoutCreatedByInput = {
    where: RunScalarWhereInput
    data: XOR<RunUpdateManyMutationInput, RunUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type RunScalarWhereInput = {
    AND?: RunScalarWhereInput | RunScalarWhereInput[]
    OR?: RunScalarWhereInput[]
    NOT?: RunScalarWhereInput | RunScalarWhereInput[]
    id?: StringFilter<"Run"> | string
    format?: EnumRunFormatFilter<"Run"> | $Enums.RunFormat
    entryFeeUsd?: DecimalFilter<"Run"> | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFilter<"Run"> | $Enums.RunTheme
    name?: StringFilter<"Run"> | string
    slotKey?: StringNullableFilter<"Run"> | string | null
    draftOpensAt?: DateTimeFilter<"Run"> | Date | string
    startsAt?: DateTimeFilter<"Run"> | Date | string
    endsAt?: DateTimeFilter<"Run"> | Date | string
    tickSeconds?: IntFilter<"Run"> | number
    maxPlayers?: IntFilter<"Run"> | number
    heatBudget?: IntFilter<"Run"> | number
    dataSource?: StringFilter<"Run"> | string
    createdById?: StringNullableFilter<"Run"> | string | null
    botsFilledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    settledAt?: DateTimeNullableFilter<"Run"> | Date | string | null
    finalState?: JsonNullableFilter<"Run">
    createdAt?: DateTimeFilter<"Run"> | Date | string
    updatedAt?: DateTimeFilter<"Run"> | Date | string
  }

  export type UserCreateWithoutTeamsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionCreateNestedManyWithoutUserInput
    runEntries?: RunEntryCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentCreateNestedManyWithoutUserInput
    createdRuns?: RunCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutTeamsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
    runEntries?: RunEntryUncheckedCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentUncheckedCreateNestedManyWithoutUserInput
    createdRuns?: RunUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutTeamsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
  }

  export type TransactionCreateWithoutTeamInput = {
    id?: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTransactionsInput
  }

  export type TransactionUncheckedCreateWithoutTeamInput = {
    id?: string
    userId: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateOrConnectWithoutTeamInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
  }

  export type ContestEntryCreateWithoutTeamInput = {
    id?: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
    contest: ContestCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateWithoutTeamInput = {
    id?: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryCreateOrConnectWithoutTeamInput = {
    where: ContestEntryWhereUniqueInput
    create: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput>
  }

  export type ContestEntryCreateManyTeamInputEnvelope = {
    data: ContestEntryCreateManyTeamInput | ContestEntryCreateManyTeamInput[]
    skipDuplicates?: boolean
  }

  export type TeamPickCreateWithoutTeamInput = {
    id?: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
  }

  export type TeamPickUncheckedCreateWithoutTeamInput = {
    id?: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
  }

  export type TeamPickCreateOrConnectWithoutTeamInput = {
    where: TeamPickWhereUniqueInput
    create: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput>
  }

  export type TeamPickCreateManyTeamInputEnvelope = {
    data: TeamPickCreateManyTeamInput | TeamPickCreateManyTeamInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutTeamsInput = {
    update: XOR<UserUpdateWithoutTeamsInput, UserUncheckedUpdateWithoutTeamsInput>
    create: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutTeamsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutTeamsInput, UserUncheckedUpdateWithoutTeamsInput>
  }

  export type UserUpdateWithoutTeamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUpdateManyWithoutUserNestedInput
    createdRuns?: RunUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutTeamsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUncheckedUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUncheckedUpdateManyWithoutUserNestedInput
    createdRuns?: RunUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type TransactionUpsertWithoutTeamInput = {
    update: XOR<TransactionUpdateWithoutTeamInput, TransactionUncheckedUpdateWithoutTeamInput>
    create: XOR<TransactionCreateWithoutTeamInput, TransactionUncheckedCreateWithoutTeamInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutTeamInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutTeamInput, TransactionUncheckedUpdateWithoutTeamInput>
  }

  export type TransactionUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUpsertWithWhereUniqueWithoutTeamInput = {
    where: ContestEntryWhereUniqueInput
    update: XOR<ContestEntryUpdateWithoutTeamInput, ContestEntryUncheckedUpdateWithoutTeamInput>
    create: XOR<ContestEntryCreateWithoutTeamInput, ContestEntryUncheckedCreateWithoutTeamInput>
  }

  export type ContestEntryUpdateWithWhereUniqueWithoutTeamInput = {
    where: ContestEntryWhereUniqueInput
    data: XOR<ContestEntryUpdateWithoutTeamInput, ContestEntryUncheckedUpdateWithoutTeamInput>
  }

  export type ContestEntryUpdateManyWithWhereWithoutTeamInput = {
    where: ContestEntryScalarWhereInput
    data: XOR<ContestEntryUpdateManyMutationInput, ContestEntryUncheckedUpdateManyWithoutTeamInput>
  }

  export type ContestEntryScalarWhereInput = {
    AND?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
    OR?: ContestEntryScalarWhereInput[]
    NOT?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
    id?: StringFilter<"ContestEntry"> | string
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
  }

  export type TeamPickUpsertWithWhereUniqueWithoutTeamInput = {
    where: TeamPickWhereUniqueInput
    update: XOR<TeamPickUpdateWithoutTeamInput, TeamPickUncheckedUpdateWithoutTeamInput>
    create: XOR<TeamPickCreateWithoutTeamInput, TeamPickUncheckedCreateWithoutTeamInput>
  }

  export type TeamPickUpdateWithWhereUniqueWithoutTeamInput = {
    where: TeamPickWhereUniqueInput
    data: XOR<TeamPickUpdateWithoutTeamInput, TeamPickUncheckedUpdateWithoutTeamInput>
  }

  export type TeamPickUpdateManyWithWhereWithoutTeamInput = {
    where: TeamPickScalarWhereInput
    data: XOR<TeamPickUpdateManyMutationInput, TeamPickUncheckedUpdateManyWithoutTeamInput>
  }

  export type TeamPickScalarWhereInput = {
    AND?: TeamPickScalarWhereInput | TeamPickScalarWhereInput[]
    OR?: TeamPickScalarWhereInput[]
    NOT?: TeamPickScalarWhereInput | TeamPickScalarWhereInput[]
    id?: StringFilter<"TeamPick"> | string
    teamId?: StringFilter<"TeamPick"> | string
    coinGeckoId?: StringFilter<"TeamPick"> | string
    role?: EnumTeamRoleFilter<"TeamPick"> | $Enums.TeamRole
    createdAt?: DateTimeFilter<"TeamPick"> | Date | string
  }

  export type TeamCreateWithoutPicksInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutPicksInput = {
    id?: string
    name: string
    userId: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutPicksInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutPicksInput, TeamUncheckedCreateWithoutPicksInput>
  }

  export type TeamUpsertWithoutPicksInput = {
    update: XOR<TeamUpdateWithoutPicksInput, TeamUncheckedUpdateWithoutPicksInput>
    create: XOR<TeamCreateWithoutPicksInput, TeamUncheckedCreateWithoutPicksInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutPicksInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutPicksInput, TeamUncheckedUpdateWithoutPicksInput>
  }

  export type TeamUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type ContestTokenCreateWithoutContestInput = {
    id?: string
    coinGeckoId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
  }

  export type ContestTokenUncheckedCreateWithoutContestInput = {
    id?: string
    coinGeckoId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
  }

  export type ContestTokenCreateOrConnectWithoutContestInput = {
    where: ContestTokenWhereUniqueInput
    create: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput>
  }

  export type ContestTokenCreateManyContestInputEnvelope = {
    data: ContestTokenCreateManyContestInput | ContestTokenCreateManyContestInput[]
    skipDuplicates?: boolean
  }

  export type ContestEntryCreateWithoutContestInput = {
    id?: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
    team: TeamCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateWithoutContestInput = {
    id?: string
    teamId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryCreateOrConnectWithoutContestInput = {
    where: ContestEntryWhereUniqueInput
    create: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput>
  }

  export type ContestEntryCreateManyContestInputEnvelope = {
    data: ContestEntryCreateManyContestInput | ContestEntryCreateManyContestInput[]
    skipDuplicates?: boolean
  }

  export type ContestTokenUpsertWithWhereUniqueWithoutContestInput = {
    where: ContestTokenWhereUniqueInput
    update: XOR<ContestTokenUpdateWithoutContestInput, ContestTokenUncheckedUpdateWithoutContestInput>
    create: XOR<ContestTokenCreateWithoutContestInput, ContestTokenUncheckedCreateWithoutContestInput>
  }

  export type ContestTokenUpdateWithWhereUniqueWithoutContestInput = {
    where: ContestTokenWhereUniqueInput
    data: XOR<ContestTokenUpdateWithoutContestInput, ContestTokenUncheckedUpdateWithoutContestInput>
  }

  export type ContestTokenUpdateManyWithWhereWithoutContestInput = {
    where: ContestTokenScalarWhereInput
    data: XOR<ContestTokenUpdateManyMutationInput, ContestTokenUncheckedUpdateManyWithoutContestInput>
  }

  export type ContestTokenScalarWhereInput = {
    AND?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
    OR?: ContestTokenScalarWhereInput[]
    NOT?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
    id?: StringFilter<"ContestToken"> | string
    coinGeckoId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
    startPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    endPrice?: DecimalNullableFilter<"ContestToken"> | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    endPriceCapturedAt?: DateTimeNullableFilter<"ContestToken"> | Date | string | null
    points?: IntFilter<"ContestToken"> | number
  }

  export type ContestEntryUpsertWithWhereUniqueWithoutContestInput = {
    where: ContestEntryWhereUniqueInput
    update: XOR<ContestEntryUpdateWithoutContestInput, ContestEntryUncheckedUpdateWithoutContestInput>
    create: XOR<ContestEntryCreateWithoutContestInput, ContestEntryUncheckedCreateWithoutContestInput>
  }

  export type ContestEntryUpdateWithWhereUniqueWithoutContestInput = {
    where: ContestEntryWhereUniqueInput
    data: XOR<ContestEntryUpdateWithoutContestInput, ContestEntryUncheckedUpdateWithoutContestInput>
  }

  export type ContestEntryUpdateManyWithWhereWithoutContestInput = {
    where: ContestEntryScalarWhereInput
    data: XOR<ContestEntryUpdateManyMutationInput, ContestEntryUncheckedUpdateManyWithoutContestInput>
  }

  export type ContestCreateWithoutContestTokensInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateWithoutContestTokensInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestCreateOrConnectWithoutContestTokensInput = {
    where: ContestWhereUniqueInput
    create: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
  }

  export type ContestUpsertWithoutContestTokensInput = {
    update: XOR<ContestUpdateWithoutContestTokensInput, ContestUncheckedUpdateWithoutContestTokensInput>
    create: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
    where?: ContestWhereInput
  }

  export type ContestUpdateToOneWithWhereWithoutContestTokensInput = {
    where?: ContestWhereInput
    data: XOR<ContestUpdateWithoutContestTokensInput, ContestUncheckedUpdateWithoutContestTokensInput>
  }

  export type ContestUpdateWithoutContestTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestEntries?: ContestEntryUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateWithoutContestTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutContestNestedInput
  }

  export type TeamCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    picks?: TeamPickCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    userId: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    picks?: TeamPickUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutContestEntriesInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutContestEntriesInput, TeamUncheckedCreateWithoutContestEntriesInput>
  }

  export type ContestCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    entryFee?: bigint | number
    prizePool?: bigint | number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestCreateOrConnectWithoutContestEntriesInput = {
    where: ContestWhereUniqueInput
    create: XOR<ContestCreateWithoutContestEntriesInput, ContestUncheckedCreateWithoutContestEntriesInput>
  }

  export type TeamUpsertWithoutContestEntriesInput = {
    update: XOR<TeamUpdateWithoutContestEntriesInput, TeamUncheckedUpdateWithoutContestEntriesInput>
    create: XOR<TeamCreateWithoutContestEntriesInput, TeamUncheckedCreateWithoutContestEntriesInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutContestEntriesInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutContestEntriesInput, TeamUncheckedUpdateWithoutContestEntriesInput>
  }

  export type TeamUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    picks?: TeamPickUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    picks?: TeamPickUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type ContestUpsertWithoutContestEntriesInput = {
    update: XOR<ContestUpdateWithoutContestEntriesInput, ContestUncheckedUpdateWithoutContestEntriesInput>
    create: XOR<ContestCreateWithoutContestEntriesInput, ContestUncheckedCreateWithoutContestEntriesInput>
    where?: ContestWhereInput
  }

  export type ContestUpdateToOneWithWhereWithoutContestEntriesInput = {
    where?: ContestWhereInput
    data: XOR<ContestUpdateWithoutContestEntriesInput, ContestUncheckedUpdateWithoutContestEntriesInput>
  }

  export type ContestUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    entryFee?: BigIntFieldUpdateOperationsInput | bigint | number
    prizePool?: BigIntFieldUpdateOperationsInput | bigint | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutContestNestedInput
  }

  export type UserCreateWithoutTransactionsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamCreateNestedManyWithoutUserInput
    runEntries?: RunEntryCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentCreateNestedManyWithoutUserInput
    createdRuns?: RunCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutTransactionsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamUncheckedCreateNestedManyWithoutUserInput
    runEntries?: RunEntryUncheckedCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentUncheckedCreateNestedManyWithoutUserInput
    createdRuns?: RunUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutTransactionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
  }

  export type TeamCreateWithoutTransactionInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
    picks?: TeamPickCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutTransactionInput = {
    id?: string
    name: string
    userId: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
    picks?: TeamPickUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutTransactionInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutTransactionInput, TeamUncheckedCreateWithoutTransactionInput>
  }

  export type UserUpsertWithoutTransactionsInput = {
    update: XOR<UserUpdateWithoutTransactionsInput, UserUncheckedUpdateWithoutTransactionsInput>
    create: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutTransactionsInput, UserUncheckedUpdateWithoutTransactionsInput>
  }

  export type UserUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUpdateManyWithoutUserNestedInput
    createdRuns?: RunUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUncheckedUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUncheckedUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUncheckedUpdateManyWithoutUserNestedInput
    createdRuns?: RunUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type TeamUpsertWithoutTransactionInput = {
    update: XOR<TeamUpdateWithoutTransactionInput, TeamUncheckedUpdateWithoutTransactionInput>
    create: XOR<TeamCreateWithoutTransactionInput, TeamUncheckedCreateWithoutTransactionInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutTransactionInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutTransactionInput, TeamUncheckedUpdateWithoutTransactionInput>
  }

  export type TeamUpdateWithoutTransactionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutTransactionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type UserCreateWithoutCreatedRunsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
    runEntries?: RunEntryCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutCreatedRunsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
    runEntries?: RunEntryUncheckedCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutCreatedRunsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreatedRunsInput, UserUncheckedCreateWithoutCreatedRunsInput>
  }

  export type RunPaymentCreateWithoutRunInput = {
    id?: string
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutRunPaymentsInput
    runEntry?: RunEntryCreateNestedOneWithoutPaymentInput
  }

  export type RunPaymentUncheckedCreateWithoutRunInput = {
    id?: string
    userId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentCreateOrConnectWithoutRunInput = {
    where: RunPaymentWhereUniqueInput
    create: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput>
  }

  export type RunPaymentCreateManyRunInputEnvelope = {
    data: RunPaymentCreateManyRunInput | RunPaymentCreateManyRunInput[]
    skipDuplicates?: boolean
  }

  export type RunTokenCreateWithoutRunInput = {
    id?: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
    picks?: RunPickCreateNestedManyWithoutRunTokenInput
  }

  export type RunTokenUncheckedCreateWithoutRunInput = {
    id?: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutRunTokenInput
  }

  export type RunTokenCreateOrConnectWithoutRunInput = {
    where: RunTokenWhereUniqueInput
    create: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput>
  }

  export type RunTokenCreateManyRunInputEnvelope = {
    data: RunTokenCreateManyRunInput | RunTokenCreateManyRunInput[]
    skipDuplicates?: boolean
  }

  export type RunEntryCreateWithoutRunInput = {
    id?: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserCreateNestedOneWithoutRunEntriesInput
    picks?: RunPickCreateNestedManyWithoutEntryInput
    payment?: RunPaymentCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryUncheckedCreateWithoutRunInput = {
    id?: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutEntryInput
    payment?: RunPaymentUncheckedCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryCreateOrConnectWithoutRunInput = {
    where: RunEntryWhereUniqueInput
    create: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput>
  }

  export type RunEntryCreateManyRunInputEnvelope = {
    data: RunEntryCreateManyRunInput | RunEntryCreateManyRunInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutCreatedRunsInput = {
    update: XOR<UserUpdateWithoutCreatedRunsInput, UserUncheckedUpdateWithoutCreatedRunsInput>
    create: XOR<UserCreateWithoutCreatedRunsInput, UserUncheckedCreateWithoutCreatedRunsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCreatedRunsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCreatedRunsInput, UserUncheckedUpdateWithoutCreatedRunsInput>
  }

  export type UserUpdateWithoutCreatedRunsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutCreatedRunsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUncheckedUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RunPaymentUpsertWithWhereUniqueWithoutRunInput = {
    where: RunPaymentWhereUniqueInput
    update: XOR<RunPaymentUpdateWithoutRunInput, RunPaymentUncheckedUpdateWithoutRunInput>
    create: XOR<RunPaymentCreateWithoutRunInput, RunPaymentUncheckedCreateWithoutRunInput>
  }

  export type RunPaymentUpdateWithWhereUniqueWithoutRunInput = {
    where: RunPaymentWhereUniqueInput
    data: XOR<RunPaymentUpdateWithoutRunInput, RunPaymentUncheckedUpdateWithoutRunInput>
  }

  export type RunPaymentUpdateManyWithWhereWithoutRunInput = {
    where: RunPaymentScalarWhereInput
    data: XOR<RunPaymentUpdateManyMutationInput, RunPaymentUncheckedUpdateManyWithoutRunInput>
  }

  export type RunTokenUpsertWithWhereUniqueWithoutRunInput = {
    where: RunTokenWhereUniqueInput
    update: XOR<RunTokenUpdateWithoutRunInput, RunTokenUncheckedUpdateWithoutRunInput>
    create: XOR<RunTokenCreateWithoutRunInput, RunTokenUncheckedCreateWithoutRunInput>
  }

  export type RunTokenUpdateWithWhereUniqueWithoutRunInput = {
    where: RunTokenWhereUniqueInput
    data: XOR<RunTokenUpdateWithoutRunInput, RunTokenUncheckedUpdateWithoutRunInput>
  }

  export type RunTokenUpdateManyWithWhereWithoutRunInput = {
    where: RunTokenScalarWhereInput
    data: XOR<RunTokenUpdateManyMutationInput, RunTokenUncheckedUpdateManyWithoutRunInput>
  }

  export type RunTokenScalarWhereInput = {
    AND?: RunTokenScalarWhereInput | RunTokenScalarWhereInput[]
    OR?: RunTokenScalarWhereInput[]
    NOT?: RunTokenScalarWhereInput | RunTokenScalarWhereInput[]
    id?: StringFilter<"RunToken"> | string
    runId?: StringFilter<"RunToken"> | string
    tokenAddress?: StringFilter<"RunToken"> | string
    poolAddress?: StringFilter<"RunToken"> | string
    symbol?: StringFilter<"RunToken"> | string
    name?: StringFilter<"RunToken"> | string
    imageUrl?: StringNullableFilter<"RunToken"> | string | null
    coinGeckoId?: StringNullableFilter<"RunToken"> | string | null
    dex?: StringNullableFilter<"RunToken"> | string | null
    source?: EnumRunTokenSourceFilter<"RunToken"> | $Enums.RunTokenSource
    heat?: IntFilter<"RunToken"> | number
    priceUsd?: FloatFilter<"RunToken"> | number
    liquidityUsd?: FloatFilter<"RunToken"> | number
    fdvUsd?: FloatNullableFilter<"RunToken"> | number | null
    volume24hUsd?: FloatFilter<"RunToken"> | number
    change1hPct?: FloatFilter<"RunToken"> | number
    change24hPct?: FloatFilter<"RunToken"> | number
    uniqueTraders1h?: IntFilter<"RunToken"> | number
    poolCreatedAt?: DateTimeFilter<"RunToken"> | Date | string
  }

  export type RunEntryUpsertWithWhereUniqueWithoutRunInput = {
    where: RunEntryWhereUniqueInput
    update: XOR<RunEntryUpdateWithoutRunInput, RunEntryUncheckedUpdateWithoutRunInput>
    create: XOR<RunEntryCreateWithoutRunInput, RunEntryUncheckedCreateWithoutRunInput>
  }

  export type RunEntryUpdateWithWhereUniqueWithoutRunInput = {
    where: RunEntryWhereUniqueInput
    data: XOR<RunEntryUpdateWithoutRunInput, RunEntryUncheckedUpdateWithoutRunInput>
  }

  export type RunEntryUpdateManyWithWhereWithoutRunInput = {
    where: RunEntryScalarWhereInput
    data: XOR<RunEntryUpdateManyMutationInput, RunEntryUncheckedUpdateManyWithoutRunInput>
  }

  export type RunCreateWithoutTokensInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: UserCreateNestedOneWithoutCreatedRunsInput
    payments?: RunPaymentCreateNestedManyWithoutRunInput
    entries?: RunEntryCreateNestedManyWithoutRunInput
  }

  export type RunUncheckedCreateWithoutTokensInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    createdById?: string | null
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: RunPaymentUncheckedCreateNestedManyWithoutRunInput
    entries?: RunEntryUncheckedCreateNestedManyWithoutRunInput
  }

  export type RunCreateOrConnectWithoutTokensInput = {
    where: RunWhereUniqueInput
    create: XOR<RunCreateWithoutTokensInput, RunUncheckedCreateWithoutTokensInput>
  }

  export type RunPickCreateWithoutRunTokenInput = {
    id?: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
    entry: RunEntryCreateNestedOneWithoutPicksInput
  }

  export type RunPickUncheckedCreateWithoutRunTokenInput = {
    id?: string
    entryId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickCreateOrConnectWithoutRunTokenInput = {
    where: RunPickWhereUniqueInput
    create: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput>
  }

  export type RunPickCreateManyRunTokenInputEnvelope = {
    data: RunPickCreateManyRunTokenInput | RunPickCreateManyRunTokenInput[]
    skipDuplicates?: boolean
  }

  export type RunUpsertWithoutTokensInput = {
    update: XOR<RunUpdateWithoutTokensInput, RunUncheckedUpdateWithoutTokensInput>
    create: XOR<RunCreateWithoutTokensInput, RunUncheckedCreateWithoutTokensInput>
    where?: RunWhereInput
  }

  export type RunUpdateToOneWithWhereWithoutTokensInput = {
    where?: RunWhereInput
    data: XOR<RunUpdateWithoutTokensInput, RunUncheckedUpdateWithoutTokensInput>
  }

  export type RunUpdateWithoutTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneWithoutCreatedRunsNestedInput
    payments?: RunPaymentUpdateManyWithoutRunNestedInput
    entries?: RunEntryUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateWithoutTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: RunPaymentUncheckedUpdateManyWithoutRunNestedInput
    entries?: RunEntryUncheckedUpdateManyWithoutRunNestedInput
  }

  export type RunPickUpsertWithWhereUniqueWithoutRunTokenInput = {
    where: RunPickWhereUniqueInput
    update: XOR<RunPickUpdateWithoutRunTokenInput, RunPickUncheckedUpdateWithoutRunTokenInput>
    create: XOR<RunPickCreateWithoutRunTokenInput, RunPickUncheckedCreateWithoutRunTokenInput>
  }

  export type RunPickUpdateWithWhereUniqueWithoutRunTokenInput = {
    where: RunPickWhereUniqueInput
    data: XOR<RunPickUpdateWithoutRunTokenInput, RunPickUncheckedUpdateWithoutRunTokenInput>
  }

  export type RunPickUpdateManyWithWhereWithoutRunTokenInput = {
    where: RunPickScalarWhereInput
    data: XOR<RunPickUpdateManyMutationInput, RunPickUncheckedUpdateManyWithoutRunTokenInput>
  }

  export type RunPickScalarWhereInput = {
    AND?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
    OR?: RunPickScalarWhereInput[]
    NOT?: RunPickScalarWhereInput | RunPickScalarWhereInput[]
    id?: StringFilter<"RunPick"> | string
    entryId?: StringFilter<"RunPick"> | string
    runTokenId?: StringFilter<"RunPick"> | string
    role?: EnumRunPickRoleFilter<"RunPick"> | $Enums.RunPickRole
    slot?: IntFilter<"RunPick"> | number
    fromTick?: IntNullableFilter<"RunPick"> | number | null
    toTick?: IntNullableFilter<"RunPick"> | number | null
    endReason?: EnumRunPickEndNullableFilter<"RunPick"> | $Enums.RunPickEnd | null
  }

  export type RunCreateWithoutEntriesInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: UserCreateNestedOneWithoutCreatedRunsInput
    payments?: RunPaymentCreateNestedManyWithoutRunInput
    tokens?: RunTokenCreateNestedManyWithoutRunInput
  }

  export type RunUncheckedCreateWithoutEntriesInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    createdById?: string | null
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: RunPaymentUncheckedCreateNestedManyWithoutRunInput
    tokens?: RunTokenUncheckedCreateNestedManyWithoutRunInput
  }

  export type RunCreateOrConnectWithoutEntriesInput = {
    where: RunWhereUniqueInput
    create: XOR<RunCreateWithoutEntriesInput, RunUncheckedCreateWithoutEntriesInput>
  }

  export type UserCreateWithoutRunEntriesInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentCreateNestedManyWithoutUserInput
    createdRuns?: RunCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutRunEntriesInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
    runPayments?: RunPaymentUncheckedCreateNestedManyWithoutUserInput
    createdRuns?: RunUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutRunEntriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRunEntriesInput, UserUncheckedCreateWithoutRunEntriesInput>
  }

  export type RunPickCreateWithoutEntryInput = {
    id?: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
    runToken: RunTokenCreateNestedOneWithoutPicksInput
  }

  export type RunPickUncheckedCreateWithoutEntryInput = {
    id?: string
    runTokenId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickCreateOrConnectWithoutEntryInput = {
    where: RunPickWhereUniqueInput
    create: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput>
  }

  export type RunPickCreateManyEntryInputEnvelope = {
    data: RunPickCreateManyEntryInput | RunPickCreateManyEntryInput[]
    skipDuplicates?: boolean
  }

  export type RunPaymentCreateWithoutRunEntryInput = {
    id?: string
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutRunPaymentsInput
    run: RunCreateNestedOneWithoutPaymentsInput
  }

  export type RunPaymentUncheckedCreateWithoutRunEntryInput = {
    id?: string
    userId: string
    runId: string
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentCreateOrConnectWithoutRunEntryInput = {
    where: RunPaymentWhereUniqueInput
    create: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
  }

  export type RunUpsertWithoutEntriesInput = {
    update: XOR<RunUpdateWithoutEntriesInput, RunUncheckedUpdateWithoutEntriesInput>
    create: XOR<RunCreateWithoutEntriesInput, RunUncheckedCreateWithoutEntriesInput>
    where?: RunWhereInput
  }

  export type RunUpdateToOneWithWhereWithoutEntriesInput = {
    where?: RunWhereInput
    data: XOR<RunUpdateWithoutEntriesInput, RunUncheckedUpdateWithoutEntriesInput>
  }

  export type RunUpdateWithoutEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneWithoutCreatedRunsNestedInput
    payments?: RunPaymentUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateWithoutEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: RunPaymentUncheckedUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUncheckedUpdateManyWithoutRunNestedInput
  }

  export type UserUpsertWithoutRunEntriesInput = {
    update: XOR<UserUpdateWithoutRunEntriesInput, UserUncheckedUpdateWithoutRunEntriesInput>
    create: XOR<UserCreateWithoutRunEntriesInput, UserUncheckedCreateWithoutRunEntriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRunEntriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRunEntriesInput, UserUncheckedUpdateWithoutRunEntriesInput>
  }

  export type UserUpdateWithoutRunEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUpdateManyWithoutUserNestedInput
    createdRuns?: RunUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutRunEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
    runPayments?: RunPaymentUncheckedUpdateManyWithoutUserNestedInput
    createdRuns?: RunUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type RunPickUpsertWithWhereUniqueWithoutEntryInput = {
    where: RunPickWhereUniqueInput
    update: XOR<RunPickUpdateWithoutEntryInput, RunPickUncheckedUpdateWithoutEntryInput>
    create: XOR<RunPickCreateWithoutEntryInput, RunPickUncheckedCreateWithoutEntryInput>
  }

  export type RunPickUpdateWithWhereUniqueWithoutEntryInput = {
    where: RunPickWhereUniqueInput
    data: XOR<RunPickUpdateWithoutEntryInput, RunPickUncheckedUpdateWithoutEntryInput>
  }

  export type RunPickUpdateManyWithWhereWithoutEntryInput = {
    where: RunPickScalarWhereInput
    data: XOR<RunPickUpdateManyMutationInput, RunPickUncheckedUpdateManyWithoutEntryInput>
  }

  export type RunPaymentUpsertWithoutRunEntryInput = {
    update: XOR<RunPaymentUpdateWithoutRunEntryInput, RunPaymentUncheckedUpdateWithoutRunEntryInput>
    create: XOR<RunPaymentCreateWithoutRunEntryInput, RunPaymentUncheckedCreateWithoutRunEntryInput>
    where?: RunPaymentWhereInput
  }

  export type RunPaymentUpdateToOneWithWhereWithoutRunEntryInput = {
    where?: RunPaymentWhereInput
    data: XOR<RunPaymentUpdateWithoutRunEntryInput, RunPaymentUncheckedUpdateWithoutRunEntryInput>
  }

  export type RunPaymentUpdateWithoutRunEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRunPaymentsNestedInput
    run?: RunUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type RunPaymentUncheckedUpdateWithoutRunEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunEntryCreateWithoutPicksInput = {
    id?: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    run: RunCreateNestedOneWithoutEntriesInput
    user?: UserCreateNestedOneWithoutRunEntriesInput
    payment?: RunPaymentCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryUncheckedCreateWithoutPicksInput = {
    id?: string
    runId: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payment?: RunPaymentUncheckedCreateNestedOneWithoutRunEntryInput
  }

  export type RunEntryCreateOrConnectWithoutPicksInput = {
    where: RunEntryWhereUniqueInput
    create: XOR<RunEntryCreateWithoutPicksInput, RunEntryUncheckedCreateWithoutPicksInput>
  }

  export type RunTokenCreateWithoutPicksInput = {
    id?: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
    run: RunCreateNestedOneWithoutTokensInput
  }

  export type RunTokenUncheckedCreateWithoutPicksInput = {
    id?: string
    runId: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
  }

  export type RunTokenCreateOrConnectWithoutPicksInput = {
    where: RunTokenWhereUniqueInput
    create: XOR<RunTokenCreateWithoutPicksInput, RunTokenUncheckedCreateWithoutPicksInput>
  }

  export type RunEntryUpsertWithoutPicksInput = {
    update: XOR<RunEntryUpdateWithoutPicksInput, RunEntryUncheckedUpdateWithoutPicksInput>
    create: XOR<RunEntryCreateWithoutPicksInput, RunEntryUncheckedCreateWithoutPicksInput>
    where?: RunEntryWhereInput
  }

  export type RunEntryUpdateToOneWithWhereWithoutPicksInput = {
    where?: RunEntryWhereInput
    data: XOR<RunEntryUpdateWithoutPicksInput, RunEntryUncheckedUpdateWithoutPicksInput>
  }

  export type RunEntryUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutEntriesNestedInput
    user?: UserUpdateOneWithoutRunEntriesNestedInput
    payment?: RunPaymentUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payment?: RunPaymentUncheckedUpdateOneWithoutRunEntryNestedInput
  }

  export type RunTokenUpsertWithoutPicksInput = {
    update: XOR<RunTokenUpdateWithoutPicksInput, RunTokenUncheckedUpdateWithoutPicksInput>
    create: XOR<RunTokenCreateWithoutPicksInput, RunTokenUncheckedCreateWithoutPicksInput>
    where?: RunTokenWhereInput
  }

  export type RunTokenUpdateToOneWithWhereWithoutPicksInput = {
    where?: RunTokenWhereInput
    data: XOR<RunTokenUpdateWithoutPicksInput, RunTokenUncheckedUpdateWithoutPicksInput>
  }

  export type RunTokenUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutTokensNestedInput
  }

  export type RunTokenUncheckedUpdateWithoutPicksInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutRunPaymentsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
    runEntries?: RunEntryCreateNestedManyWithoutUserInput
    createdRuns?: RunCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutRunPaymentsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    teams?: TeamUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
    runEntries?: RunEntryUncheckedCreateNestedManyWithoutUserInput
    createdRuns?: RunUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutRunPaymentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRunPaymentsInput, UserUncheckedCreateWithoutRunPaymentsInput>
  }

  export type RunCreateWithoutPaymentsInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: UserCreateNestedOneWithoutCreatedRunsInput
    tokens?: RunTokenCreateNestedManyWithoutRunInput
    entries?: RunEntryCreateNestedManyWithoutRunInput
  }

  export type RunUncheckedCreateWithoutPaymentsInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    createdById?: string | null
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    tokens?: RunTokenUncheckedCreateNestedManyWithoutRunInput
    entries?: RunEntryUncheckedCreateNestedManyWithoutRunInput
  }

  export type RunCreateOrConnectWithoutPaymentsInput = {
    where: RunWhereUniqueInput
    create: XOR<RunCreateWithoutPaymentsInput, RunUncheckedCreateWithoutPaymentsInput>
  }

  export type RunEntryCreateWithoutPaymentInput = {
    id?: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    run: RunCreateNestedOneWithoutEntriesInput
    user?: UserCreateNestedOneWithoutRunEntriesInput
    picks?: RunPickCreateNestedManyWithoutEntryInput
  }

  export type RunEntryUncheckedCreateWithoutPaymentInput = {
    id?: string
    runId: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    picks?: RunPickUncheckedCreateNestedManyWithoutEntryInput
  }

  export type RunEntryCreateOrConnectWithoutPaymentInput = {
    where: RunEntryWhereUniqueInput
    create: XOR<RunEntryCreateWithoutPaymentInput, RunEntryUncheckedCreateWithoutPaymentInput>
  }

  export type UserUpsertWithoutRunPaymentsInput = {
    update: XOR<UserUpdateWithoutRunPaymentsInput, UserUncheckedUpdateWithoutRunPaymentsInput>
    create: XOR<UserCreateWithoutRunPaymentsInput, UserUncheckedCreateWithoutRunPaymentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRunPaymentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRunPaymentsInput, UserUncheckedUpdateWithoutRunPaymentsInput>
  }

  export type UserUpdateWithoutRunPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUpdateManyWithoutUserNestedInput
    createdRuns?: RunUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutRunPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    privyId?: StringFieldUpdateOperationsInput | string
    walletAddress?: StringFieldUpdateOperationsInput | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teams?: TeamUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
    runEntries?: RunEntryUncheckedUpdateManyWithoutUserNestedInput
    createdRuns?: RunUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type RunUpsertWithoutPaymentsInput = {
    update: XOR<RunUpdateWithoutPaymentsInput, RunUncheckedUpdateWithoutPaymentsInput>
    create: XOR<RunCreateWithoutPaymentsInput, RunUncheckedCreateWithoutPaymentsInput>
    where?: RunWhereInput
  }

  export type RunUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: RunWhereInput
    data: XOR<RunUpdateWithoutPaymentsInput, RunUncheckedUpdateWithoutPaymentsInput>
  }

  export type RunUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneWithoutCreatedRunsNestedInput
    tokens?: RunTokenUpdateManyWithoutRunNestedInput
    entries?: RunEntryUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RunTokenUncheckedUpdateManyWithoutRunNestedInput
    entries?: RunEntryUncheckedUpdateManyWithoutRunNestedInput
  }

  export type RunEntryUpsertWithoutPaymentInput = {
    update: XOR<RunEntryUpdateWithoutPaymentInput, RunEntryUncheckedUpdateWithoutPaymentInput>
    create: XOR<RunEntryCreateWithoutPaymentInput, RunEntryUncheckedCreateWithoutPaymentInput>
    where?: RunEntryWhereInput
  }

  export type RunEntryUpdateToOneWithWhereWithoutPaymentInput = {
    where?: RunEntryWhereInput
    data: XOR<RunEntryUpdateWithoutPaymentInput, RunEntryUncheckedUpdateWithoutPaymentInput>
  }

  export type RunEntryUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutEntriesNestedInput
    user?: UserUpdateOneWithoutRunEntriesNestedInput
    picks?: RunPickUpdateManyWithoutEntryNestedInput
  }

  export type RunEntryUncheckedUpdateWithoutPaymentInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutEntryNestedInput
  }

  export type TeamCreateManyUserInput = {
    id?: string
    name: string
    coinGeckoIds?: TeamCreatecoinGeckoIdsInput | string[]
    format?: $Enums.ContestFormat
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateManyUserInput = {
    id?: string
    teamId: string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunEntryCreateManyUserInput = {
    id?: string
    runId: string
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentCreateManyUserInput = {
    id?: string
    runId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunCreateManyCreatedByInput = {
    id?: string
    format: $Enums.RunFormat
    entryFeeUsd?: Decimal | DecimalJsLike | number | string
    theme?: $Enums.RunTheme
    name: string
    slotKey?: string | null
    draftOpensAt: Date | string
    startsAt: Date | string
    endsAt: Date | string
    tickSeconds?: number
    maxPlayers: number
    heatBudget?: number
    dataSource?: string
    botsFilledAt?: Date | string | null
    settledAt?: Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
    picks?: TeamPickUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    coinGeckoIds?: TeamUpdatecoinGeckoIdsInput | string[]
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunEntryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutEntriesNestedInput
    picks?: RunPickUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUncheckedUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: RunUpdateOneRequiredWithoutPaymentsNestedInput
    runEntry?: RunEntryUpdateOneWithoutPaymentNestedInput
  }

  export type RunPaymentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    runId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: RunPaymentUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUpdateManyWithoutRunNestedInput
    entries?: RunEntryUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: RunPaymentUncheckedUpdateManyWithoutRunNestedInput
    tokens?: RunTokenUncheckedUpdateManyWithoutRunNestedInput
    entries?: RunEntryUncheckedUpdateManyWithoutRunNestedInput
  }

  export type RunUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    format?: EnumRunFormatFieldUpdateOperationsInput | $Enums.RunFormat
    entryFeeUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    theme?: EnumRunThemeFieldUpdateOperationsInput | $Enums.RunTheme
    name?: StringFieldUpdateOperationsInput | string
    slotKey?: NullableStringFieldUpdateOperationsInput | string | null
    draftOpensAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tickSeconds?: IntFieldUpdateOperationsInput | number
    maxPlayers?: IntFieldUpdateOperationsInput | number
    heatBudget?: IntFieldUpdateOperationsInput | number
    dataSource?: StringFieldUpdateOperationsInput | string
    botsFilledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    settledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finalState?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryCreateManyTeamInput = {
    id?: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamPickCreateManyTeamInput = {
    id?: string
    coinGeckoId: string
    role: $Enums.TeamRole
    createdAt?: Date | string
  }

  export type ContestEntryUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contest?: ContestUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamPickUncheckedUpdateManyWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    role?: EnumTeamRoleFieldUpdateOperationsInput | $Enums.TeamRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestTokenCreateManyContestInput = {
    id?: string
    coinGeckoId: string
    startPrice?: Decimal | DecimalJsLike | number | string | null
    endPrice?: Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: Date | string | null
    endPriceCapturedAt?: Date | string | null
    points?: number
  }

  export type ContestEntryCreateManyContestInput = {
    id?: string
    teamId: string
    totalPoints?: number
    joinedAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestTokenUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestTokenUncheckedUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestTokenUncheckedUpdateManyWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    startPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    endPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    startPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endPriceCapturedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    points?: IntFieldUpdateOperationsInput | number
  }

  export type ContestEntryUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentCreateManyRunInput = {
    id?: string
    userId: string
    runEntryId?: string | null
    amountUsd: Decimal | DecimalJsLike | number | string
    lamports: bigint | number
    signature: string
    status?: $Enums.TransactionStatus
    confirmationTimeStamp?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunTokenCreateManyRunInput = {
    id?: string
    tokenAddress: string
    poolAddress: string
    symbol: string
    name: string
    imageUrl?: string | null
    coinGeckoId?: string | null
    dex?: string | null
    source: $Enums.RunTokenSource
    heat: number
    priceUsd: number
    liquidityUsd: number
    fdvUsd?: number | null
    volume24hUsd: number
    change1hPct: number
    change24hPct: number
    uniqueTraders1h: number
    poolCreatedAt: Date | string
  }

  export type RunEntryCreateManyRunInput = {
    id?: string
    userId?: string | null
    isBot?: boolean
    displayName: string
    finalScore?: number | null
    finalRank?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RunPaymentUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRunPaymentsNestedInput
    runEntry?: RunEntryUpdateOneWithoutPaymentNestedInput
  }

  export type RunPaymentUncheckedUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPaymentUncheckedUpdateManyWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    runEntryId?: NullableStringFieldUpdateOperationsInput | string | null
    amountUsd?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lamports?: BigIntFieldUpdateOperationsInput | bigint | number
    signature?: StringFieldUpdateOperationsInput | string
    status?: EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus
    confirmationTimeStamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunTokenUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUpdateManyWithoutRunTokenNestedInput
  }

  export type RunTokenUncheckedUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutRunTokenNestedInput
  }

  export type RunTokenUncheckedUpdateManyWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenAddress?: StringFieldUpdateOperationsInput | string
    poolAddress?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    coinGeckoId?: NullableStringFieldUpdateOperationsInput | string | null
    dex?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumRunTokenSourceFieldUpdateOperationsInput | $Enums.RunTokenSource
    heat?: IntFieldUpdateOperationsInput | number
    priceUsd?: FloatFieldUpdateOperationsInput | number
    liquidityUsd?: FloatFieldUpdateOperationsInput | number
    fdvUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    volume24hUsd?: FloatFieldUpdateOperationsInput | number
    change1hPct?: FloatFieldUpdateOperationsInput | number
    change24hPct?: FloatFieldUpdateOperationsInput | number
    uniqueTraders1h?: IntFieldUpdateOperationsInput | number
    poolCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunEntryUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneWithoutRunEntriesNestedInput
    picks?: RunPickUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    picks?: RunPickUncheckedUpdateManyWithoutEntryNestedInput
    payment?: RunPaymentUncheckedUpdateOneWithoutRunEntryNestedInput
  }

  export type RunEntryUncheckedUpdateManyWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    isBot?: BoolFieldUpdateOperationsInput | boolean
    displayName?: StringFieldUpdateOperationsInput | string
    finalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    finalRank?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RunPickCreateManyRunTokenInput = {
    id?: string
    entryId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickUpdateWithoutRunTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
    entry?: RunEntryUpdateOneRequiredWithoutPicksNestedInput
  }

  export type RunPickUncheckedUpdateWithoutRunTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    entryId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPickUncheckedUpdateManyWithoutRunTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    entryId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPickCreateManyEntryInput = {
    id?: string
    runTokenId: string
    role?: $Enums.RunPickRole
    slot: number
    fromTick?: number | null
    toTick?: number | null
    endReason?: $Enums.RunPickEnd | null
  }

  export type RunPickUpdateWithoutEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
    runToken?: RunTokenUpdateOneRequiredWithoutPicksNestedInput
  }

  export type RunPickUncheckedUpdateWithoutEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    runTokenId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }

  export type RunPickUncheckedUpdateManyWithoutEntryInput = {
    id?: StringFieldUpdateOperationsInput | string
    runTokenId?: StringFieldUpdateOperationsInput | string
    role?: EnumRunPickRoleFieldUpdateOperationsInput | $Enums.RunPickRole
    slot?: IntFieldUpdateOperationsInput | number
    fromTick?: NullableIntFieldUpdateOperationsInput | number | null
    toTick?: NullableIntFieldUpdateOperationsInput | number | null
    endReason?: NullableEnumRunPickEndFieldUpdateOperationsInput | $Enums.RunPickEnd | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}