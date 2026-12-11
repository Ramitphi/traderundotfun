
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
 * Model Token
 * 
 */
export type Token = $Result.DefaultSelection<Prisma.$TokenPayload>
/**
 * Model TokenMarketData
 * 
 */
export type TokenMarketData = $Result.DefaultSelection<Prisma.$TokenMarketDataPayload>
/**
 * Model TeamToken
 * 
 */
export type TeamToken = $Result.DefaultSelection<Prisma.$TeamTokenPayload>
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
 * Model TokenScore
 * 
 */
export type TokenScore = $Result.DefaultSelection<Prisma.$TokenScorePayload>
/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>

/**
 * Enums
 */
export namespace $Enums {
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

}

export type ContestFormat = $Enums.ContestFormat

export const ContestFormat: typeof $Enums.ContestFormat

export type ContestStatus = $Enums.ContestStatus

export const ContestStatus: typeof $Enums.ContestStatus

export type TransactionStatus = $Enums.TransactionStatus

export const TransactionStatus: typeof $Enums.TransactionStatus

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
   * `prisma.token`: Exposes CRUD operations for the **Token** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tokens
    * const tokens = await prisma.token.findMany()
    * ```
    */
  get token(): Prisma.TokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tokenMarketData`: Exposes CRUD operations for the **TokenMarketData** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TokenMarketData
    * const tokenMarketData = await prisma.tokenMarketData.findMany()
    * ```
    */
  get tokenMarketData(): Prisma.TokenMarketDataDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.teamToken`: Exposes CRUD operations for the **TeamToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TeamTokens
    * const teamTokens = await prisma.teamToken.findMany()
    * ```
    */
  get teamToken(): Prisma.TeamTokenDelegate<ExtArgs, ClientOptions>;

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
   * `prisma.tokenScore`: Exposes CRUD operations for the **TokenScore** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TokenScores
    * const tokenScores = await prisma.tokenScore.findMany()
    * ```
    */
  get tokenScore(): Prisma.TokenScoreDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;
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
    Token: 'Token',
    TokenMarketData: 'TokenMarketData',
    TeamToken: 'TeamToken',
    Contest: 'Contest',
    ContestToken: 'ContestToken',
    ContestEntry: 'ContestEntry',
    TokenScore: 'TokenScore',
    Transaction: 'Transaction'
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
      modelProps: "user" | "team" | "token" | "tokenMarketData" | "teamToken" | "contest" | "contestToken" | "contestEntry" | "tokenScore" | "transaction"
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
      Token: {
        payload: Prisma.$TokenPayload<ExtArgs>
        fields: Prisma.TokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          findFirst: {
            args: Prisma.TokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          findMany: {
            args: Prisma.TokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>[]
          }
          create: {
            args: Prisma.TokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          createMany: {
            args: Prisma.TokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>[]
          }
          delete: {
            args: Prisma.TokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          update: {
            args: Prisma.TokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          deleteMany: {
            args: Prisma.TokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>[]
          }
          upsert: {
            args: Prisma.TokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenPayload>
          }
          aggregate: {
            args: Prisma.TokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateToken>
          }
          groupBy: {
            args: Prisma.TokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<TokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.TokenCountArgs<ExtArgs>
            result: $Utils.Optional<TokenCountAggregateOutputType> | number
          }
        }
      }
      TokenMarketData: {
        payload: Prisma.$TokenMarketDataPayload<ExtArgs>
        fields: Prisma.TokenMarketDataFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TokenMarketDataFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TokenMarketDataFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          findFirst: {
            args: Prisma.TokenMarketDataFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TokenMarketDataFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          findMany: {
            args: Prisma.TokenMarketDataFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>[]
          }
          create: {
            args: Prisma.TokenMarketDataCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          createMany: {
            args: Prisma.TokenMarketDataCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TokenMarketDataCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>[]
          }
          delete: {
            args: Prisma.TokenMarketDataDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          update: {
            args: Prisma.TokenMarketDataUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          deleteMany: {
            args: Prisma.TokenMarketDataDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TokenMarketDataUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TokenMarketDataUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>[]
          }
          upsert: {
            args: Prisma.TokenMarketDataUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenMarketDataPayload>
          }
          aggregate: {
            args: Prisma.TokenMarketDataAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTokenMarketData>
          }
          groupBy: {
            args: Prisma.TokenMarketDataGroupByArgs<ExtArgs>
            result: $Utils.Optional<TokenMarketDataGroupByOutputType>[]
          }
          count: {
            args: Prisma.TokenMarketDataCountArgs<ExtArgs>
            result: $Utils.Optional<TokenMarketDataCountAggregateOutputType> | number
          }
        }
      }
      TeamToken: {
        payload: Prisma.$TeamTokenPayload<ExtArgs>
        fields: Prisma.TeamTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          findFirst: {
            args: Prisma.TeamTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          findMany: {
            args: Prisma.TeamTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>[]
          }
          create: {
            args: Prisma.TeamTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          createMany: {
            args: Prisma.TeamTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>[]
          }
          delete: {
            args: Prisma.TeamTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          update: {
            args: Prisma.TeamTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          deleteMany: {
            args: Prisma.TeamTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>[]
          }
          upsert: {
            args: Prisma.TeamTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamTokenPayload>
          }
          aggregate: {
            args: Prisma.TeamTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeamToken>
          }
          groupBy: {
            args: Prisma.TeamTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamTokenCountArgs<ExtArgs>
            result: $Utils.Optional<TeamTokenCountAggregateOutputType> | number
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
      TokenScore: {
        payload: Prisma.$TokenScorePayload<ExtArgs>
        fields: Prisma.TokenScoreFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TokenScoreFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TokenScoreFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          findFirst: {
            args: Prisma.TokenScoreFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TokenScoreFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          findMany: {
            args: Prisma.TokenScoreFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>[]
          }
          create: {
            args: Prisma.TokenScoreCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          createMany: {
            args: Prisma.TokenScoreCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TokenScoreCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>[]
          }
          delete: {
            args: Prisma.TokenScoreDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          update: {
            args: Prisma.TokenScoreUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          deleteMany: {
            args: Prisma.TokenScoreDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TokenScoreUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TokenScoreUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>[]
          }
          upsert: {
            args: Prisma.TokenScoreUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TokenScorePayload>
          }
          aggregate: {
            args: Prisma.TokenScoreAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTokenScore>
          }
          groupBy: {
            args: Prisma.TokenScoreGroupByArgs<ExtArgs>
            result: $Utils.Optional<TokenScoreGroupByOutputType>[]
          }
          count: {
            args: Prisma.TokenScoreCountArgs<ExtArgs>
            result: $Utils.Optional<TokenScoreCountAggregateOutputType> | number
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
    token?: TokenOmit
    tokenMarketData?: TokenMarketDataOmit
    teamToken?: TeamTokenOmit
    contest?: ContestOmit
    contestToken?: ContestTokenOmit
    contestEntry?: ContestEntryOmit
    tokenScore?: TokenScoreOmit
    transaction?: TransactionOmit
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
    contestEntries: number
    transactions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teams?: boolean | UserCountOutputTypeCountTeamsArgs
    contestEntries?: boolean | UserCountOutputTypeCountContestEntriesArgs
    transactions?: boolean | UserCountOutputTypeCountTransactionsArgs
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
  export type UserCountOutputTypeCountContestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestEntryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }


  /**
   * Count Type TeamCountOutputType
   */

  export type TeamCountOutputType = {
    teamTokens: number
    contestEntries: number
  }

  export type TeamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teamTokens?: boolean | TeamCountOutputTypeCountTeamTokensArgs
    contestEntries?: boolean | TeamCountOutputTypeCountContestEntriesArgs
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
  export type TeamCountOutputTypeCountTeamTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamTokenWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountContestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestEntryWhereInput
  }


  /**
   * Count Type TokenCountOutputType
   */

  export type TokenCountOutputType = {
    teamTokens: number
    tokenMarketData: number
    contestTokens: number
    tokenScores: number
  }

  export type TokenCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teamTokens?: boolean | TokenCountOutputTypeCountTeamTokensArgs
    tokenMarketData?: boolean | TokenCountOutputTypeCountTokenMarketDataArgs
    contestTokens?: boolean | TokenCountOutputTypeCountContestTokensArgs
    tokenScores?: boolean | TokenCountOutputTypeCountTokenScoresArgs
  }

  // Custom InputTypes
  /**
   * TokenCountOutputType without action
   */
  export type TokenCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenCountOutputType
     */
    select?: TokenCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TokenCountOutputType without action
   */
  export type TokenCountOutputTypeCountTeamTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamTokenWhereInput
  }

  /**
   * TokenCountOutputType without action
   */
  export type TokenCountOutputTypeCountTokenMarketDataArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenMarketDataWhereInput
  }

  /**
   * TokenCountOutputType without action
   */
  export type TokenCountOutputTypeCountContestTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContestTokenWhereInput
  }

  /**
   * TokenCountOutputType without action
   */
  export type TokenCountOutputTypeCountTokenScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenScoreWhereInput
  }


  /**
   * Count Type ContestCountOutputType
   */

  export type ContestCountOutputType = {
    contestTokens: number
    contestEntries: number
    tokenScores: number
  }

  export type ContestCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contestTokens?: boolean | ContestCountOutputTypeCountContestTokensArgs
    contestEntries?: boolean | ContestCountOutputTypeCountContestEntriesArgs
    tokenScores?: boolean | ContestCountOutputTypeCountTokenScoresArgs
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
   * ContestCountOutputType without action
   */
  export type ContestCountOutputTypeCountTokenScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenScoreWhereInput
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
    contestEntries?: boolean | User$contestEntriesArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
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
    contestEntries?: boolean | User$contestEntriesArgs<ExtArgs>
    transactions?: boolean | User$transactionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      teams: Prisma.$TeamPayload<ExtArgs>[]
      contestEntries: Prisma.$ContestEntryPayload<ExtArgs>[]
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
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
    contestEntries<T extends User$contestEntriesArgs<ExtArgs> = {}>(args?: Subset<T, User$contestEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends User$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, User$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * User.contestEntries
   */
  export type User$contestEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    _avg: TeamAvgAggregateOutputType | null
    _sum: TeamSumAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  export type TeamAvgAggregateOutputType = {
    teamSize: number | null
  }

  export type TeamSumAggregateOutputType = {
    teamSize: number | null
  }

  export type TeamMinAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    teamSize: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeamMaxAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    teamSize: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TeamCountAggregateOutputType = {
    id: number
    name: number
    userId: number
    teamSize: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TeamAvgAggregateInputType = {
    teamSize?: true
  }

  export type TeamSumAggregateInputType = {
    teamSize?: true
  }

  export type TeamMinAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    teamSize?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeamMaxAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    teamSize?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TeamCountAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    teamSize?: true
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
     * Select which fields to average
    **/
    _avg?: TeamAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TeamSumAggregateInputType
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
    _avg?: TeamAvgAggregateInputType
    _sum?: TeamSumAggregateInputType
    _min?: TeamMinAggregateInputType
    _max?: TeamMaxAggregateInputType
  }

  export type TeamGroupByOutputType = {
    id: string
    name: string
    userId: string
    teamSize: number
    createdAt: Date
    updatedAt: Date
    _count: TeamCountAggregateOutputType | null
    _avg: TeamAvgAggregateOutputType | null
    _sum: TeamSumAggregateOutputType | null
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
    teamSize?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    teamTokens?: boolean | Team$teamTokensArgs<ExtArgs>
    transaction?: boolean | Team$transactionArgs<ExtArgs>
    contestEntries?: boolean | Team$contestEntriesArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    teamSize?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    teamSize?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectScalar = {
    id?: boolean
    name?: boolean
    userId?: boolean
    teamSize?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TeamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "userId" | "teamSize" | "createdAt" | "updatedAt", ExtArgs["result"]["team"]>
  export type TeamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    teamTokens?: boolean | Team$teamTokensArgs<ExtArgs>
    transaction?: boolean | Team$transactionArgs<ExtArgs>
    contestEntries?: boolean | Team$contestEntriesArgs<ExtArgs>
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
      teamTokens: Prisma.$TeamTokenPayload<ExtArgs>[]
      transaction: Prisma.$TransactionPayload<ExtArgs> | null
      contestEntries: Prisma.$ContestEntryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      userId: string
      teamSize: number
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
    teamTokens<T extends Team$teamTokensArgs<ExtArgs> = {}>(args?: Subset<T, Team$teamTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transaction<T extends Team$transactionArgs<ExtArgs> = {}>(args?: Subset<T, Team$transactionArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    contestEntries<T extends Team$contestEntriesArgs<ExtArgs> = {}>(args?: Subset<T, Team$contestEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly teamSize: FieldRef<"Team", 'Int'>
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
   * Team.teamTokens
   */
  export type Team$teamTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    where?: TeamTokenWhereInput
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    cursor?: TeamTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamTokenScalarFieldEnum | TeamTokenScalarFieldEnum[]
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
   * Model Token
   */

  export type AggregateToken = {
    _count: TokenCountAggregateOutputType | null
    _min: TokenMinAggregateOutputType | null
    _max: TokenMaxAggregateOutputType | null
  }

  export type TokenMinAggregateOutputType = {
    id: string | null
    coinGeckoId: string | null
    name: string | null
    symbol: string | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TokenMaxAggregateOutputType = {
    id: string | null
    coinGeckoId: string | null
    name: string | null
    symbol: string | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TokenCountAggregateOutputType = {
    id: number
    coinGeckoId: number
    name: number
    symbol: number
    image: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TokenMinAggregateInputType = {
    id?: true
    coinGeckoId?: true
    name?: true
    symbol?: true
    image?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TokenMaxAggregateInputType = {
    id?: true
    coinGeckoId?: true
    name?: true
    symbol?: true
    image?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TokenCountAggregateInputType = {
    id?: true
    coinGeckoId?: true
    name?: true
    symbol?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Token to aggregate.
     */
    where?: TokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tokens to fetch.
     */
    orderBy?: TokenOrderByWithRelationInput | TokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tokens
    **/
    _count?: true | TokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TokenMaxAggregateInputType
  }

  export type GetTokenAggregateType<T extends TokenAggregateArgs> = {
        [P in keyof T & keyof AggregateToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateToken[P]>
      : GetScalarType<T[P], AggregateToken[P]>
  }




  export type TokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenWhereInput
    orderBy?: TokenOrderByWithAggregationInput | TokenOrderByWithAggregationInput[]
    by: TokenScalarFieldEnum[] | TokenScalarFieldEnum
    having?: TokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TokenCountAggregateInputType | true
    _min?: TokenMinAggregateInputType
    _max?: TokenMaxAggregateInputType
  }

  export type TokenGroupByOutputType = {
    id: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt: Date
    updatedAt: Date
    _count: TokenCountAggregateOutputType | null
    _min: TokenMinAggregateOutputType | null
    _max: TokenMaxAggregateOutputType | null
  }

  type GetTokenGroupByPayload<T extends TokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TokenGroupByOutputType[P]>
            : GetScalarType<T[P], TokenGroupByOutputType[P]>
        }
      >
    >


  export type TokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    name?: boolean
    symbol?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    teamTokens?: boolean | Token$teamTokensArgs<ExtArgs>
    tokenMarketData?: boolean | Token$tokenMarketDataArgs<ExtArgs>
    contestTokens?: boolean | Token$contestTokensArgs<ExtArgs>
    tokenScores?: boolean | Token$tokenScoresArgs<ExtArgs>
    _count?: boolean | TokenCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["token"]>

  export type TokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    name?: boolean
    symbol?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["token"]>

  export type TokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coinGeckoId?: boolean
    name?: boolean
    symbol?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["token"]>

  export type TokenSelectScalar = {
    id?: boolean
    coinGeckoId?: boolean
    name?: boolean
    symbol?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "coinGeckoId" | "name" | "symbol" | "image" | "createdAt" | "updatedAt", ExtArgs["result"]["token"]>
  export type TokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teamTokens?: boolean | Token$teamTokensArgs<ExtArgs>
    tokenMarketData?: boolean | Token$tokenMarketDataArgs<ExtArgs>
    contestTokens?: boolean | Token$contestTokensArgs<ExtArgs>
    tokenScores?: boolean | Token$tokenScoresArgs<ExtArgs>
    _count?: boolean | TokenCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Token"
    objects: {
      teamTokens: Prisma.$TeamTokenPayload<ExtArgs>[]
      tokenMarketData: Prisma.$TokenMarketDataPayload<ExtArgs>[]
      contestTokens: Prisma.$ContestTokenPayload<ExtArgs>[]
      tokenScores: Prisma.$TokenScorePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      coinGeckoId: string
      name: string
      symbol: string
      image: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["token"]>
    composites: {}
  }

  type TokenGetPayload<S extends boolean | null | undefined | TokenDefaultArgs> = $Result.GetResult<Prisma.$TokenPayload, S>

  type TokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TokenCountAggregateInputType | true
    }

  export interface TokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Token'], meta: { name: 'Token' } }
    /**
     * Find zero or one Token that matches the filter.
     * @param {TokenFindUniqueArgs} args - Arguments to find a Token
     * @example
     * // Get one Token
     * const token = await prisma.token.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TokenFindUniqueArgs>(args: SelectSubset<T, TokenFindUniqueArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Token that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TokenFindUniqueOrThrowArgs} args - Arguments to find a Token
     * @example
     * // Get one Token
     * const token = await prisma.token.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TokenFindUniqueOrThrowArgs>(args: SelectSubset<T, TokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Token that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenFindFirstArgs} args - Arguments to find a Token
     * @example
     * // Get one Token
     * const token = await prisma.token.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TokenFindFirstArgs>(args?: SelectSubset<T, TokenFindFirstArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Token that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenFindFirstOrThrowArgs} args - Arguments to find a Token
     * @example
     * // Get one Token
     * const token = await prisma.token.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TokenFindFirstOrThrowArgs>(args?: SelectSubset<T, TokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tokens
     * const tokens = await prisma.token.findMany()
     * 
     * // Get first 10 Tokens
     * const tokens = await prisma.token.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tokenWithIdOnly = await prisma.token.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TokenFindManyArgs>(args?: SelectSubset<T, TokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Token.
     * @param {TokenCreateArgs} args - Arguments to create a Token.
     * @example
     * // Create one Token
     * const Token = await prisma.token.create({
     *   data: {
     *     // ... data to create a Token
     *   }
     * })
     * 
     */
    create<T extends TokenCreateArgs>(args: SelectSubset<T, TokenCreateArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tokens.
     * @param {TokenCreateManyArgs} args - Arguments to create many Tokens.
     * @example
     * // Create many Tokens
     * const token = await prisma.token.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TokenCreateManyArgs>(args?: SelectSubset<T, TokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tokens and returns the data saved in the database.
     * @param {TokenCreateManyAndReturnArgs} args - Arguments to create many Tokens.
     * @example
     * // Create many Tokens
     * const token = await prisma.token.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tokens and only return the `id`
     * const tokenWithIdOnly = await prisma.token.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TokenCreateManyAndReturnArgs>(args?: SelectSubset<T, TokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Token.
     * @param {TokenDeleteArgs} args - Arguments to delete one Token.
     * @example
     * // Delete one Token
     * const Token = await prisma.token.delete({
     *   where: {
     *     // ... filter to delete one Token
     *   }
     * })
     * 
     */
    delete<T extends TokenDeleteArgs>(args: SelectSubset<T, TokenDeleteArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Token.
     * @param {TokenUpdateArgs} args - Arguments to update one Token.
     * @example
     * // Update one Token
     * const token = await prisma.token.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TokenUpdateArgs>(args: SelectSubset<T, TokenUpdateArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tokens.
     * @param {TokenDeleteManyArgs} args - Arguments to filter Tokens to delete.
     * @example
     * // Delete a few Tokens
     * const { count } = await prisma.token.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TokenDeleteManyArgs>(args?: SelectSubset<T, TokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tokens
     * const token = await prisma.token.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TokenUpdateManyArgs>(args: SelectSubset<T, TokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tokens and returns the data updated in the database.
     * @param {TokenUpdateManyAndReturnArgs} args - Arguments to update many Tokens.
     * @example
     * // Update many Tokens
     * const token = await prisma.token.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tokens and only return the `id`
     * const tokenWithIdOnly = await prisma.token.updateManyAndReturn({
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
    updateManyAndReturn<T extends TokenUpdateManyAndReturnArgs>(args: SelectSubset<T, TokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Token.
     * @param {TokenUpsertArgs} args - Arguments to update or create a Token.
     * @example
     * // Update or create a Token
     * const token = await prisma.token.upsert({
     *   create: {
     *     // ... data to create a Token
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Token we want to update
     *   }
     * })
     */
    upsert<T extends TokenUpsertArgs>(args: SelectSubset<T, TokenUpsertArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenCountArgs} args - Arguments to filter Tokens to count.
     * @example
     * // Count the number of Tokens
     * const count = await prisma.token.count({
     *   where: {
     *     // ... the filter for the Tokens we want to count
     *   }
     * })
    **/
    count<T extends TokenCountArgs>(
      args?: Subset<T, TokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Token.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TokenAggregateArgs>(args: Subset<T, TokenAggregateArgs>): Prisma.PrismaPromise<GetTokenAggregateType<T>>

    /**
     * Group by Token.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenGroupByArgs} args - Group by arguments.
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
      T extends TokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TokenGroupByArgs['orderBy'] }
        : { orderBy?: TokenGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Token model
   */
  readonly fields: TokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Token.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    teamTokens<T extends Token$teamTokensArgs<ExtArgs> = {}>(args?: Subset<T, Token$teamTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tokenMarketData<T extends Token$tokenMarketDataArgs<ExtArgs> = {}>(args?: Subset<T, Token$tokenMarketDataArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contestTokens<T extends Token$contestTokensArgs<ExtArgs> = {}>(args?: Subset<T, Token$contestTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContestTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tokenScores<T extends Token$tokenScoresArgs<ExtArgs> = {}>(args?: Subset<T, Token$tokenScoresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Token model
   */
  interface TokenFieldRefs {
    readonly id: FieldRef<"Token", 'String'>
    readonly coinGeckoId: FieldRef<"Token", 'String'>
    readonly name: FieldRef<"Token", 'String'>
    readonly symbol: FieldRef<"Token", 'String'>
    readonly image: FieldRef<"Token", 'String'>
    readonly createdAt: FieldRef<"Token", 'DateTime'>
    readonly updatedAt: FieldRef<"Token", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Token findUnique
   */
  export type TokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter, which Token to fetch.
     */
    where: TokenWhereUniqueInput
  }

  /**
   * Token findUniqueOrThrow
   */
  export type TokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter, which Token to fetch.
     */
    where: TokenWhereUniqueInput
  }

  /**
   * Token findFirst
   */
  export type TokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter, which Token to fetch.
     */
    where?: TokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tokens to fetch.
     */
    orderBy?: TokenOrderByWithRelationInput | TokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tokens.
     */
    cursor?: TokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tokens.
     */
    distinct?: TokenScalarFieldEnum | TokenScalarFieldEnum[]
  }

  /**
   * Token findFirstOrThrow
   */
  export type TokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter, which Token to fetch.
     */
    where?: TokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tokens to fetch.
     */
    orderBy?: TokenOrderByWithRelationInput | TokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tokens.
     */
    cursor?: TokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tokens.
     */
    distinct?: TokenScalarFieldEnum | TokenScalarFieldEnum[]
  }

  /**
   * Token findMany
   */
  export type TokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter, which Tokens to fetch.
     */
    where?: TokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tokens to fetch.
     */
    orderBy?: TokenOrderByWithRelationInput | TokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tokens.
     */
    cursor?: TokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tokens.
     */
    skip?: number
    distinct?: TokenScalarFieldEnum | TokenScalarFieldEnum[]
  }

  /**
   * Token create
   */
  export type TokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * The data needed to create a Token.
     */
    data: XOR<TokenCreateInput, TokenUncheckedCreateInput>
  }

  /**
   * Token createMany
   */
  export type TokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tokens.
     */
    data: TokenCreateManyInput | TokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Token createManyAndReturn
   */
  export type TokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * The data used to create many Tokens.
     */
    data: TokenCreateManyInput | TokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Token update
   */
  export type TokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * The data needed to update a Token.
     */
    data: XOR<TokenUpdateInput, TokenUncheckedUpdateInput>
    /**
     * Choose, which Token to update.
     */
    where: TokenWhereUniqueInput
  }

  /**
   * Token updateMany
   */
  export type TokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tokens.
     */
    data: XOR<TokenUpdateManyMutationInput, TokenUncheckedUpdateManyInput>
    /**
     * Filter which Tokens to update
     */
    where?: TokenWhereInput
    /**
     * Limit how many Tokens to update.
     */
    limit?: number
  }

  /**
   * Token updateManyAndReturn
   */
  export type TokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * The data used to update Tokens.
     */
    data: XOR<TokenUpdateManyMutationInput, TokenUncheckedUpdateManyInput>
    /**
     * Filter which Tokens to update
     */
    where?: TokenWhereInput
    /**
     * Limit how many Tokens to update.
     */
    limit?: number
  }

  /**
   * Token upsert
   */
  export type TokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * The filter to search for the Token to update in case it exists.
     */
    where: TokenWhereUniqueInput
    /**
     * In case the Token found by the `where` argument doesn't exist, create a new Token with this data.
     */
    create: XOR<TokenCreateInput, TokenUncheckedCreateInput>
    /**
     * In case the Token was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TokenUpdateInput, TokenUncheckedUpdateInput>
  }

  /**
   * Token delete
   */
  export type TokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
    /**
     * Filter which Token to delete.
     */
    where: TokenWhereUniqueInput
  }

  /**
   * Token deleteMany
   */
  export type TokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tokens to delete
     */
    where?: TokenWhereInput
    /**
     * Limit how many Tokens to delete.
     */
    limit?: number
  }

  /**
   * Token.teamTokens
   */
  export type Token$teamTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    where?: TeamTokenWhereInput
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    cursor?: TeamTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TeamTokenScalarFieldEnum | TeamTokenScalarFieldEnum[]
  }

  /**
   * Token.tokenMarketData
   */
  export type Token$tokenMarketDataArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    where?: TokenMarketDataWhereInput
    orderBy?: TokenMarketDataOrderByWithRelationInput | TokenMarketDataOrderByWithRelationInput[]
    cursor?: TokenMarketDataWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TokenMarketDataScalarFieldEnum | TokenMarketDataScalarFieldEnum[]
  }

  /**
   * Token.contestTokens
   */
  export type Token$contestTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * Token.tokenScores
   */
  export type Token$tokenScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    where?: TokenScoreWhereInput
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    cursor?: TokenScoreWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TokenScoreScalarFieldEnum | TokenScoreScalarFieldEnum[]
  }

  /**
   * Token without action
   */
  export type TokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Token
     */
    select?: TokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Token
     */
    omit?: TokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenInclude<ExtArgs> | null
  }


  /**
   * Model TokenMarketData
   */

  export type AggregateTokenMarketData = {
    _count: TokenMarketDataCountAggregateOutputType | null
    _avg: TokenMarketDataAvgAggregateOutputType | null
    _sum: TokenMarketDataSumAggregateOutputType | null
    _min: TokenMarketDataMinAggregateOutputType | null
    _max: TokenMarketDataMaxAggregateOutputType | null
  }

  export type TokenMarketDataAvgAggregateOutputType = {
    currentPrice: Decimal | null
    ath: Decimal | null
    atl: Decimal | null
    totalVolume: Decimal | null
    high24h: Decimal | null
    low24h: Decimal | null
    marketCap: Decimal | null
    marketCapRank: number | null
    totalSupply: Decimal | null
    maxSupply: Decimal | null
  }

  export type TokenMarketDataSumAggregateOutputType = {
    currentPrice: Decimal | null
    ath: Decimal | null
    atl: Decimal | null
    totalVolume: Decimal | null
    high24h: Decimal | null
    low24h: Decimal | null
    marketCap: Decimal | null
    marketCapRank: number | null
    totalSupply: Decimal | null
    maxSupply: Decimal | null
  }

  export type TokenMarketDataMinAggregateOutputType = {
    id: string | null
    tokenId: string | null
    currentPrice: Decimal | null
    ath: Decimal | null
    atl: Decimal | null
    totalVolume: Decimal | null
    high24h: Decimal | null
    low24h: Decimal | null
    marketCap: Decimal | null
    marketCapRank: number | null
    totalSupply: Decimal | null
    maxSupply: Decimal | null
    capturedAt: Date | null
  }

  export type TokenMarketDataMaxAggregateOutputType = {
    id: string | null
    tokenId: string | null
    currentPrice: Decimal | null
    ath: Decimal | null
    atl: Decimal | null
    totalVolume: Decimal | null
    high24h: Decimal | null
    low24h: Decimal | null
    marketCap: Decimal | null
    marketCapRank: number | null
    totalSupply: Decimal | null
    maxSupply: Decimal | null
    capturedAt: Date | null
  }

  export type TokenMarketDataCountAggregateOutputType = {
    id: number
    tokenId: number
    currentPrice: number
    ath: number
    atl: number
    totalVolume: number
    high24h: number
    low24h: number
    marketCap: number
    marketCapRank: number
    totalSupply: number
    maxSupply: number
    capturedAt: number
    _all: number
  }


  export type TokenMarketDataAvgAggregateInputType = {
    currentPrice?: true
    ath?: true
    atl?: true
    totalVolume?: true
    high24h?: true
    low24h?: true
    marketCap?: true
    marketCapRank?: true
    totalSupply?: true
    maxSupply?: true
  }

  export type TokenMarketDataSumAggregateInputType = {
    currentPrice?: true
    ath?: true
    atl?: true
    totalVolume?: true
    high24h?: true
    low24h?: true
    marketCap?: true
    marketCapRank?: true
    totalSupply?: true
    maxSupply?: true
  }

  export type TokenMarketDataMinAggregateInputType = {
    id?: true
    tokenId?: true
    currentPrice?: true
    ath?: true
    atl?: true
    totalVolume?: true
    high24h?: true
    low24h?: true
    marketCap?: true
    marketCapRank?: true
    totalSupply?: true
    maxSupply?: true
    capturedAt?: true
  }

  export type TokenMarketDataMaxAggregateInputType = {
    id?: true
    tokenId?: true
    currentPrice?: true
    ath?: true
    atl?: true
    totalVolume?: true
    high24h?: true
    low24h?: true
    marketCap?: true
    marketCapRank?: true
    totalSupply?: true
    maxSupply?: true
    capturedAt?: true
  }

  export type TokenMarketDataCountAggregateInputType = {
    id?: true
    tokenId?: true
    currentPrice?: true
    ath?: true
    atl?: true
    totalVolume?: true
    high24h?: true
    low24h?: true
    marketCap?: true
    marketCapRank?: true
    totalSupply?: true
    maxSupply?: true
    capturedAt?: true
    _all?: true
  }

  export type TokenMarketDataAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TokenMarketData to aggregate.
     */
    where?: TokenMarketDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenMarketData to fetch.
     */
    orderBy?: TokenMarketDataOrderByWithRelationInput | TokenMarketDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TokenMarketDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenMarketData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenMarketData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TokenMarketData
    **/
    _count?: true | TokenMarketDataCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TokenMarketDataAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TokenMarketDataSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TokenMarketDataMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TokenMarketDataMaxAggregateInputType
  }

  export type GetTokenMarketDataAggregateType<T extends TokenMarketDataAggregateArgs> = {
        [P in keyof T & keyof AggregateTokenMarketData]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTokenMarketData[P]>
      : GetScalarType<T[P], AggregateTokenMarketData[P]>
  }




  export type TokenMarketDataGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenMarketDataWhereInput
    orderBy?: TokenMarketDataOrderByWithAggregationInput | TokenMarketDataOrderByWithAggregationInput[]
    by: TokenMarketDataScalarFieldEnum[] | TokenMarketDataScalarFieldEnum
    having?: TokenMarketDataScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TokenMarketDataCountAggregateInputType | true
    _avg?: TokenMarketDataAvgAggregateInputType
    _sum?: TokenMarketDataSumAggregateInputType
    _min?: TokenMarketDataMinAggregateInputType
    _max?: TokenMarketDataMaxAggregateInputType
  }

  export type TokenMarketDataGroupByOutputType = {
    id: string
    tokenId: string
    currentPrice: Decimal | null
    ath: Decimal | null
    atl: Decimal | null
    totalVolume: Decimal | null
    high24h: Decimal | null
    low24h: Decimal | null
    marketCap: Decimal | null
    marketCapRank: number | null
    totalSupply: Decimal | null
    maxSupply: Decimal | null
    capturedAt: Date
    _count: TokenMarketDataCountAggregateOutputType | null
    _avg: TokenMarketDataAvgAggregateOutputType | null
    _sum: TokenMarketDataSumAggregateOutputType | null
    _min: TokenMarketDataMinAggregateOutputType | null
    _max: TokenMarketDataMaxAggregateOutputType | null
  }

  type GetTokenMarketDataGroupByPayload<T extends TokenMarketDataGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TokenMarketDataGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TokenMarketDataGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TokenMarketDataGroupByOutputType[P]>
            : GetScalarType<T[P], TokenMarketDataGroupByOutputType[P]>
        }
      >
    >


  export type TokenMarketDataSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    currentPrice?: boolean
    ath?: boolean
    atl?: boolean
    totalVolume?: boolean
    high24h?: boolean
    low24h?: boolean
    marketCap?: boolean
    marketCapRank?: boolean
    totalSupply?: boolean
    maxSupply?: boolean
    capturedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenMarketData"]>

  export type TokenMarketDataSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    currentPrice?: boolean
    ath?: boolean
    atl?: boolean
    totalVolume?: boolean
    high24h?: boolean
    low24h?: boolean
    marketCap?: boolean
    marketCapRank?: boolean
    totalSupply?: boolean
    maxSupply?: boolean
    capturedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenMarketData"]>

  export type TokenMarketDataSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    currentPrice?: boolean
    ath?: boolean
    atl?: boolean
    totalVolume?: boolean
    high24h?: boolean
    low24h?: boolean
    marketCap?: boolean
    marketCapRank?: boolean
    totalSupply?: boolean
    maxSupply?: boolean
    capturedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenMarketData"]>

  export type TokenMarketDataSelectScalar = {
    id?: boolean
    tokenId?: boolean
    currentPrice?: boolean
    ath?: boolean
    atl?: boolean
    totalVolume?: boolean
    high24h?: boolean
    low24h?: boolean
    marketCap?: boolean
    marketCapRank?: boolean
    totalSupply?: boolean
    maxSupply?: boolean
    capturedAt?: boolean
  }

  export type TokenMarketDataOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tokenId" | "currentPrice" | "ath" | "atl" | "totalVolume" | "high24h" | "low24h" | "marketCap" | "marketCapRank" | "totalSupply" | "maxSupply" | "capturedAt", ExtArgs["result"]["tokenMarketData"]>
  export type TokenMarketDataInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }
  export type TokenMarketDataIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }
  export type TokenMarketDataIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }

  export type $TokenMarketDataPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TokenMarketData"
    objects: {
      token: Prisma.$TokenPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tokenId: string
      currentPrice: Prisma.Decimal | null
      ath: Prisma.Decimal | null
      atl: Prisma.Decimal | null
      totalVolume: Prisma.Decimal | null
      high24h: Prisma.Decimal | null
      low24h: Prisma.Decimal | null
      marketCap: Prisma.Decimal | null
      marketCapRank: number | null
      totalSupply: Prisma.Decimal | null
      maxSupply: Prisma.Decimal | null
      capturedAt: Date
    }, ExtArgs["result"]["tokenMarketData"]>
    composites: {}
  }

  type TokenMarketDataGetPayload<S extends boolean | null | undefined | TokenMarketDataDefaultArgs> = $Result.GetResult<Prisma.$TokenMarketDataPayload, S>

  type TokenMarketDataCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TokenMarketDataFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TokenMarketDataCountAggregateInputType | true
    }

  export interface TokenMarketDataDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TokenMarketData'], meta: { name: 'TokenMarketData' } }
    /**
     * Find zero or one TokenMarketData that matches the filter.
     * @param {TokenMarketDataFindUniqueArgs} args - Arguments to find a TokenMarketData
     * @example
     * // Get one TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TokenMarketDataFindUniqueArgs>(args: SelectSubset<T, TokenMarketDataFindUniqueArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TokenMarketData that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TokenMarketDataFindUniqueOrThrowArgs} args - Arguments to find a TokenMarketData
     * @example
     * // Get one TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TokenMarketDataFindUniqueOrThrowArgs>(args: SelectSubset<T, TokenMarketDataFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TokenMarketData that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataFindFirstArgs} args - Arguments to find a TokenMarketData
     * @example
     * // Get one TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TokenMarketDataFindFirstArgs>(args?: SelectSubset<T, TokenMarketDataFindFirstArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TokenMarketData that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataFindFirstOrThrowArgs} args - Arguments to find a TokenMarketData
     * @example
     * // Get one TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TokenMarketDataFindFirstOrThrowArgs>(args?: SelectSubset<T, TokenMarketDataFindFirstOrThrowArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TokenMarketData that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findMany()
     * 
     * // Get first 10 TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tokenMarketDataWithIdOnly = await prisma.tokenMarketData.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TokenMarketDataFindManyArgs>(args?: SelectSubset<T, TokenMarketDataFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TokenMarketData.
     * @param {TokenMarketDataCreateArgs} args - Arguments to create a TokenMarketData.
     * @example
     * // Create one TokenMarketData
     * const TokenMarketData = await prisma.tokenMarketData.create({
     *   data: {
     *     // ... data to create a TokenMarketData
     *   }
     * })
     * 
     */
    create<T extends TokenMarketDataCreateArgs>(args: SelectSubset<T, TokenMarketDataCreateArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TokenMarketData.
     * @param {TokenMarketDataCreateManyArgs} args - Arguments to create many TokenMarketData.
     * @example
     * // Create many TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TokenMarketDataCreateManyArgs>(args?: SelectSubset<T, TokenMarketDataCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TokenMarketData and returns the data saved in the database.
     * @param {TokenMarketDataCreateManyAndReturnArgs} args - Arguments to create many TokenMarketData.
     * @example
     * // Create many TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TokenMarketData and only return the `id`
     * const tokenMarketDataWithIdOnly = await prisma.tokenMarketData.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TokenMarketDataCreateManyAndReturnArgs>(args?: SelectSubset<T, TokenMarketDataCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TokenMarketData.
     * @param {TokenMarketDataDeleteArgs} args - Arguments to delete one TokenMarketData.
     * @example
     * // Delete one TokenMarketData
     * const TokenMarketData = await prisma.tokenMarketData.delete({
     *   where: {
     *     // ... filter to delete one TokenMarketData
     *   }
     * })
     * 
     */
    delete<T extends TokenMarketDataDeleteArgs>(args: SelectSubset<T, TokenMarketDataDeleteArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TokenMarketData.
     * @param {TokenMarketDataUpdateArgs} args - Arguments to update one TokenMarketData.
     * @example
     * // Update one TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TokenMarketDataUpdateArgs>(args: SelectSubset<T, TokenMarketDataUpdateArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TokenMarketData.
     * @param {TokenMarketDataDeleteManyArgs} args - Arguments to filter TokenMarketData to delete.
     * @example
     * // Delete a few TokenMarketData
     * const { count } = await prisma.tokenMarketData.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TokenMarketDataDeleteManyArgs>(args?: SelectSubset<T, TokenMarketDataDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TokenMarketData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TokenMarketDataUpdateManyArgs>(args: SelectSubset<T, TokenMarketDataUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TokenMarketData and returns the data updated in the database.
     * @param {TokenMarketDataUpdateManyAndReturnArgs} args - Arguments to update many TokenMarketData.
     * @example
     * // Update many TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TokenMarketData and only return the `id`
     * const tokenMarketDataWithIdOnly = await prisma.tokenMarketData.updateManyAndReturn({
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
    updateManyAndReturn<T extends TokenMarketDataUpdateManyAndReturnArgs>(args: SelectSubset<T, TokenMarketDataUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TokenMarketData.
     * @param {TokenMarketDataUpsertArgs} args - Arguments to update or create a TokenMarketData.
     * @example
     * // Update or create a TokenMarketData
     * const tokenMarketData = await prisma.tokenMarketData.upsert({
     *   create: {
     *     // ... data to create a TokenMarketData
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TokenMarketData we want to update
     *   }
     * })
     */
    upsert<T extends TokenMarketDataUpsertArgs>(args: SelectSubset<T, TokenMarketDataUpsertArgs<ExtArgs>>): Prisma__TokenMarketDataClient<$Result.GetResult<Prisma.$TokenMarketDataPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TokenMarketData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataCountArgs} args - Arguments to filter TokenMarketData to count.
     * @example
     * // Count the number of TokenMarketData
     * const count = await prisma.tokenMarketData.count({
     *   where: {
     *     // ... the filter for the TokenMarketData we want to count
     *   }
     * })
    **/
    count<T extends TokenMarketDataCountArgs>(
      args?: Subset<T, TokenMarketDataCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TokenMarketDataCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TokenMarketData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TokenMarketDataAggregateArgs>(args: Subset<T, TokenMarketDataAggregateArgs>): Prisma.PrismaPromise<GetTokenMarketDataAggregateType<T>>

    /**
     * Group by TokenMarketData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenMarketDataGroupByArgs} args - Group by arguments.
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
      T extends TokenMarketDataGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TokenMarketDataGroupByArgs['orderBy'] }
        : { orderBy?: TokenMarketDataGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TokenMarketDataGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTokenMarketDataGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TokenMarketData model
   */
  readonly fields: TokenMarketDataFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TokenMarketData.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TokenMarketDataClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    token<T extends TokenDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TokenDefaultArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TokenMarketData model
   */
  interface TokenMarketDataFieldRefs {
    readonly id: FieldRef<"TokenMarketData", 'String'>
    readonly tokenId: FieldRef<"TokenMarketData", 'String'>
    readonly currentPrice: FieldRef<"TokenMarketData", 'Decimal'>
    readonly ath: FieldRef<"TokenMarketData", 'Decimal'>
    readonly atl: FieldRef<"TokenMarketData", 'Decimal'>
    readonly totalVolume: FieldRef<"TokenMarketData", 'Decimal'>
    readonly high24h: FieldRef<"TokenMarketData", 'Decimal'>
    readonly low24h: FieldRef<"TokenMarketData", 'Decimal'>
    readonly marketCap: FieldRef<"TokenMarketData", 'Decimal'>
    readonly marketCapRank: FieldRef<"TokenMarketData", 'Int'>
    readonly totalSupply: FieldRef<"TokenMarketData", 'Decimal'>
    readonly maxSupply: FieldRef<"TokenMarketData", 'Decimal'>
    readonly capturedAt: FieldRef<"TokenMarketData", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TokenMarketData findUnique
   */
  export type TokenMarketDataFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter, which TokenMarketData to fetch.
     */
    where: TokenMarketDataWhereUniqueInput
  }

  /**
   * TokenMarketData findUniqueOrThrow
   */
  export type TokenMarketDataFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter, which TokenMarketData to fetch.
     */
    where: TokenMarketDataWhereUniqueInput
  }

  /**
   * TokenMarketData findFirst
   */
  export type TokenMarketDataFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter, which TokenMarketData to fetch.
     */
    where?: TokenMarketDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenMarketData to fetch.
     */
    orderBy?: TokenMarketDataOrderByWithRelationInput | TokenMarketDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TokenMarketData.
     */
    cursor?: TokenMarketDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenMarketData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenMarketData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TokenMarketData.
     */
    distinct?: TokenMarketDataScalarFieldEnum | TokenMarketDataScalarFieldEnum[]
  }

  /**
   * TokenMarketData findFirstOrThrow
   */
  export type TokenMarketDataFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter, which TokenMarketData to fetch.
     */
    where?: TokenMarketDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenMarketData to fetch.
     */
    orderBy?: TokenMarketDataOrderByWithRelationInput | TokenMarketDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TokenMarketData.
     */
    cursor?: TokenMarketDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenMarketData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenMarketData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TokenMarketData.
     */
    distinct?: TokenMarketDataScalarFieldEnum | TokenMarketDataScalarFieldEnum[]
  }

  /**
   * TokenMarketData findMany
   */
  export type TokenMarketDataFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter, which TokenMarketData to fetch.
     */
    where?: TokenMarketDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenMarketData to fetch.
     */
    orderBy?: TokenMarketDataOrderByWithRelationInput | TokenMarketDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TokenMarketData.
     */
    cursor?: TokenMarketDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenMarketData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenMarketData.
     */
    skip?: number
    distinct?: TokenMarketDataScalarFieldEnum | TokenMarketDataScalarFieldEnum[]
  }

  /**
   * TokenMarketData create
   */
  export type TokenMarketDataCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * The data needed to create a TokenMarketData.
     */
    data: XOR<TokenMarketDataCreateInput, TokenMarketDataUncheckedCreateInput>
  }

  /**
   * TokenMarketData createMany
   */
  export type TokenMarketDataCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TokenMarketData.
     */
    data: TokenMarketDataCreateManyInput | TokenMarketDataCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TokenMarketData createManyAndReturn
   */
  export type TokenMarketDataCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * The data used to create many TokenMarketData.
     */
    data: TokenMarketDataCreateManyInput | TokenMarketDataCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TokenMarketData update
   */
  export type TokenMarketDataUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * The data needed to update a TokenMarketData.
     */
    data: XOR<TokenMarketDataUpdateInput, TokenMarketDataUncheckedUpdateInput>
    /**
     * Choose, which TokenMarketData to update.
     */
    where: TokenMarketDataWhereUniqueInput
  }

  /**
   * TokenMarketData updateMany
   */
  export type TokenMarketDataUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TokenMarketData.
     */
    data: XOR<TokenMarketDataUpdateManyMutationInput, TokenMarketDataUncheckedUpdateManyInput>
    /**
     * Filter which TokenMarketData to update
     */
    where?: TokenMarketDataWhereInput
    /**
     * Limit how many TokenMarketData to update.
     */
    limit?: number
  }

  /**
   * TokenMarketData updateManyAndReturn
   */
  export type TokenMarketDataUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * The data used to update TokenMarketData.
     */
    data: XOR<TokenMarketDataUpdateManyMutationInput, TokenMarketDataUncheckedUpdateManyInput>
    /**
     * Filter which TokenMarketData to update
     */
    where?: TokenMarketDataWhereInput
    /**
     * Limit how many TokenMarketData to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TokenMarketData upsert
   */
  export type TokenMarketDataUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * The filter to search for the TokenMarketData to update in case it exists.
     */
    where: TokenMarketDataWhereUniqueInput
    /**
     * In case the TokenMarketData found by the `where` argument doesn't exist, create a new TokenMarketData with this data.
     */
    create: XOR<TokenMarketDataCreateInput, TokenMarketDataUncheckedCreateInput>
    /**
     * In case the TokenMarketData was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TokenMarketDataUpdateInput, TokenMarketDataUncheckedUpdateInput>
  }

  /**
   * TokenMarketData delete
   */
  export type TokenMarketDataDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
    /**
     * Filter which TokenMarketData to delete.
     */
    where: TokenMarketDataWhereUniqueInput
  }

  /**
   * TokenMarketData deleteMany
   */
  export type TokenMarketDataDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TokenMarketData to delete
     */
    where?: TokenMarketDataWhereInput
    /**
     * Limit how many TokenMarketData to delete.
     */
    limit?: number
  }

  /**
   * TokenMarketData without action
   */
  export type TokenMarketDataDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenMarketData
     */
    select?: TokenMarketDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenMarketData
     */
    omit?: TokenMarketDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenMarketDataInclude<ExtArgs> | null
  }


  /**
   * Model TeamToken
   */

  export type AggregateTeamToken = {
    _count: TeamTokenCountAggregateOutputType | null
    _min: TeamTokenMinAggregateOutputType | null
    _max: TeamTokenMaxAggregateOutputType | null
  }

  export type TeamTokenMinAggregateOutputType = {
    id: string | null
    teamId: string | null
    tokenId: string | null
  }

  export type TeamTokenMaxAggregateOutputType = {
    id: string | null
    teamId: string | null
    tokenId: string | null
  }

  export type TeamTokenCountAggregateOutputType = {
    id: number
    teamId: number
    tokenId: number
    _all: number
  }


  export type TeamTokenMinAggregateInputType = {
    id?: true
    teamId?: true
    tokenId?: true
  }

  export type TeamTokenMaxAggregateInputType = {
    id?: true
    teamId?: true
    tokenId?: true
  }

  export type TeamTokenCountAggregateInputType = {
    id?: true
    teamId?: true
    tokenId?: true
    _all?: true
  }

  export type TeamTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamToken to aggregate.
     */
    where?: TeamTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamTokens to fetch.
     */
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TeamTokens
    **/
    _count?: true | TeamTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamTokenMaxAggregateInputType
  }

  export type GetTeamTokenAggregateType<T extends TeamTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateTeamToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeamToken[P]>
      : GetScalarType<T[P], AggregateTeamToken[P]>
  }




  export type TeamTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamTokenWhereInput
    orderBy?: TeamTokenOrderByWithAggregationInput | TeamTokenOrderByWithAggregationInput[]
    by: TeamTokenScalarFieldEnum[] | TeamTokenScalarFieldEnum
    having?: TeamTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamTokenCountAggregateInputType | true
    _min?: TeamTokenMinAggregateInputType
    _max?: TeamTokenMaxAggregateInputType
  }

  export type TeamTokenGroupByOutputType = {
    id: string
    teamId: string
    tokenId: string
    _count: TeamTokenCountAggregateOutputType | null
    _min: TeamTokenMinAggregateOutputType | null
    _max: TeamTokenMaxAggregateOutputType | null
  }

  type GetTeamTokenGroupByPayload<T extends TeamTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamTokenGroupByOutputType[P]>
            : GetScalarType<T[P], TeamTokenGroupByOutputType[P]>
        }
      >
    >


  export type TeamTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    tokenId?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamToken"]>

  export type TeamTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    tokenId?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamToken"]>

  export type TeamTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamId?: boolean
    tokenId?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teamToken"]>

  export type TeamTokenSelectScalar = {
    id?: boolean
    teamId?: boolean
    tokenId?: boolean
  }

  export type TeamTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "teamId" | "tokenId", ExtArgs["result"]["teamToken"]>
  export type TeamTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }
  export type TeamTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }
  export type TeamTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    token?: boolean | TokenDefaultArgs<ExtArgs>
  }

  export type $TeamTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TeamToken"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs>
      token: Prisma.$TokenPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      teamId: string
      tokenId: string
    }, ExtArgs["result"]["teamToken"]>
    composites: {}
  }

  type TeamTokenGetPayload<S extends boolean | null | undefined | TeamTokenDefaultArgs> = $Result.GetResult<Prisma.$TeamTokenPayload, S>

  type TeamTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamTokenCountAggregateInputType | true
    }

  export interface TeamTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TeamToken'], meta: { name: 'TeamToken' } }
    /**
     * Find zero or one TeamToken that matches the filter.
     * @param {TeamTokenFindUniqueArgs} args - Arguments to find a TeamToken
     * @example
     * // Get one TeamToken
     * const teamToken = await prisma.teamToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamTokenFindUniqueArgs>(args: SelectSubset<T, TeamTokenFindUniqueArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TeamToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamTokenFindUniqueOrThrowArgs} args - Arguments to find a TeamToken
     * @example
     * // Get one TeamToken
     * const teamToken = await prisma.teamToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenFindFirstArgs} args - Arguments to find a TeamToken
     * @example
     * // Get one TeamToken
     * const teamToken = await prisma.teamToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamTokenFindFirstArgs>(args?: SelectSubset<T, TeamTokenFindFirstArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TeamToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenFindFirstOrThrowArgs} args - Arguments to find a TeamToken
     * @example
     * // Get one TeamToken
     * const teamToken = await prisma.teamToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TeamTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeamTokens
     * const teamTokens = await prisma.teamToken.findMany()
     * 
     * // Get first 10 TeamTokens
     * const teamTokens = await prisma.teamToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teamTokenWithIdOnly = await prisma.teamToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeamTokenFindManyArgs>(args?: SelectSubset<T, TeamTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TeamToken.
     * @param {TeamTokenCreateArgs} args - Arguments to create a TeamToken.
     * @example
     * // Create one TeamToken
     * const TeamToken = await prisma.teamToken.create({
     *   data: {
     *     // ... data to create a TeamToken
     *   }
     * })
     * 
     */
    create<T extends TeamTokenCreateArgs>(args: SelectSubset<T, TeamTokenCreateArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TeamTokens.
     * @param {TeamTokenCreateManyArgs} args - Arguments to create many TeamTokens.
     * @example
     * // Create many TeamTokens
     * const teamToken = await prisma.teamToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamTokenCreateManyArgs>(args?: SelectSubset<T, TeamTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TeamTokens and returns the data saved in the database.
     * @param {TeamTokenCreateManyAndReturnArgs} args - Arguments to create many TeamTokens.
     * @example
     * // Create many TeamTokens
     * const teamToken = await prisma.teamToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TeamTokens and only return the `id`
     * const teamTokenWithIdOnly = await prisma.teamToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TeamToken.
     * @param {TeamTokenDeleteArgs} args - Arguments to delete one TeamToken.
     * @example
     * // Delete one TeamToken
     * const TeamToken = await prisma.teamToken.delete({
     *   where: {
     *     // ... filter to delete one TeamToken
     *   }
     * })
     * 
     */
    delete<T extends TeamTokenDeleteArgs>(args: SelectSubset<T, TeamTokenDeleteArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TeamToken.
     * @param {TeamTokenUpdateArgs} args - Arguments to update one TeamToken.
     * @example
     * // Update one TeamToken
     * const teamToken = await prisma.teamToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamTokenUpdateArgs>(args: SelectSubset<T, TeamTokenUpdateArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TeamTokens.
     * @param {TeamTokenDeleteManyArgs} args - Arguments to filter TeamTokens to delete.
     * @example
     * // Delete a few TeamTokens
     * const { count } = await prisma.teamToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamTokenDeleteManyArgs>(args?: SelectSubset<T, TeamTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeamTokens
     * const teamToken = await prisma.teamToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamTokenUpdateManyArgs>(args: SelectSubset<T, TeamTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TeamTokens and returns the data updated in the database.
     * @param {TeamTokenUpdateManyAndReturnArgs} args - Arguments to update many TeamTokens.
     * @example
     * // Update many TeamTokens
     * const teamToken = await prisma.teamToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TeamTokens and only return the `id`
     * const teamTokenWithIdOnly = await prisma.teamToken.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TeamToken.
     * @param {TeamTokenUpsertArgs} args - Arguments to update or create a TeamToken.
     * @example
     * // Update or create a TeamToken
     * const teamToken = await prisma.teamToken.upsert({
     *   create: {
     *     // ... data to create a TeamToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeamToken we want to update
     *   }
     * })
     */
    upsert<T extends TeamTokenUpsertArgs>(args: SelectSubset<T, TeamTokenUpsertArgs<ExtArgs>>): Prisma__TeamTokenClient<$Result.GetResult<Prisma.$TeamTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TeamTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenCountArgs} args - Arguments to filter TeamTokens to count.
     * @example
     * // Count the number of TeamTokens
     * const count = await prisma.teamToken.count({
     *   where: {
     *     // ... the filter for the TeamTokens we want to count
     *   }
     * })
    **/
    count<T extends TeamTokenCountArgs>(
      args?: Subset<T, TeamTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TeamToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamTokenAggregateArgs>(args: Subset<T, TeamTokenAggregateArgs>): Prisma.PrismaPromise<GetTeamTokenAggregateType<T>>

    /**
     * Group by TeamToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamTokenGroupByArgs} args - Group by arguments.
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
      T extends TeamTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamTokenGroupByArgs['orderBy'] }
        : { orderBy?: TeamTokenGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TeamTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TeamToken model
   */
  readonly fields: TeamTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TeamToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    token<T extends TokenDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TokenDefaultArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TeamToken model
   */
  interface TeamTokenFieldRefs {
    readonly id: FieldRef<"TeamToken", 'String'>
    readonly teamId: FieldRef<"TeamToken", 'String'>
    readonly tokenId: FieldRef<"TeamToken", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TeamToken findUnique
   */
  export type TeamTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter, which TeamToken to fetch.
     */
    where: TeamTokenWhereUniqueInput
  }

  /**
   * TeamToken findUniqueOrThrow
   */
  export type TeamTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter, which TeamToken to fetch.
     */
    where: TeamTokenWhereUniqueInput
  }

  /**
   * TeamToken findFirst
   */
  export type TeamTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter, which TeamToken to fetch.
     */
    where?: TeamTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamTokens to fetch.
     */
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamTokens.
     */
    cursor?: TeamTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamTokens.
     */
    distinct?: TeamTokenScalarFieldEnum | TeamTokenScalarFieldEnum[]
  }

  /**
   * TeamToken findFirstOrThrow
   */
  export type TeamTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter, which TeamToken to fetch.
     */
    where?: TeamTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamTokens to fetch.
     */
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TeamTokens.
     */
    cursor?: TeamTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TeamTokens.
     */
    distinct?: TeamTokenScalarFieldEnum | TeamTokenScalarFieldEnum[]
  }

  /**
   * TeamToken findMany
   */
  export type TeamTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter, which TeamTokens to fetch.
     */
    where?: TeamTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TeamTokens to fetch.
     */
    orderBy?: TeamTokenOrderByWithRelationInput | TeamTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TeamTokens.
     */
    cursor?: TeamTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TeamTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TeamTokens.
     */
    skip?: number
    distinct?: TeamTokenScalarFieldEnum | TeamTokenScalarFieldEnum[]
  }

  /**
   * TeamToken create
   */
  export type TeamTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a TeamToken.
     */
    data: XOR<TeamTokenCreateInput, TeamTokenUncheckedCreateInput>
  }

  /**
   * TeamToken createMany
   */
  export type TeamTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeamTokens.
     */
    data: TeamTokenCreateManyInput | TeamTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TeamToken createManyAndReturn
   */
  export type TeamTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * The data used to create many TeamTokens.
     */
    data: TeamTokenCreateManyInput | TeamTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamToken update
   */
  export type TeamTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a TeamToken.
     */
    data: XOR<TeamTokenUpdateInput, TeamTokenUncheckedUpdateInput>
    /**
     * Choose, which TeamToken to update.
     */
    where: TeamTokenWhereUniqueInput
  }

  /**
   * TeamToken updateMany
   */
  export type TeamTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TeamTokens.
     */
    data: XOR<TeamTokenUpdateManyMutationInput, TeamTokenUncheckedUpdateManyInput>
    /**
     * Filter which TeamTokens to update
     */
    where?: TeamTokenWhereInput
    /**
     * Limit how many TeamTokens to update.
     */
    limit?: number
  }

  /**
   * TeamToken updateManyAndReturn
   */
  export type TeamTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * The data used to update TeamTokens.
     */
    data: XOR<TeamTokenUpdateManyMutationInput, TeamTokenUncheckedUpdateManyInput>
    /**
     * Filter which TeamTokens to update
     */
    where?: TeamTokenWhereInput
    /**
     * Limit how many TeamTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TeamToken upsert
   */
  export type TeamTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the TeamToken to update in case it exists.
     */
    where: TeamTokenWhereUniqueInput
    /**
     * In case the TeamToken found by the `where` argument doesn't exist, create a new TeamToken with this data.
     */
    create: XOR<TeamTokenCreateInput, TeamTokenUncheckedCreateInput>
    /**
     * In case the TeamToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamTokenUpdateInput, TeamTokenUncheckedUpdateInput>
  }

  /**
   * TeamToken delete
   */
  export type TeamTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
    /**
     * Filter which TeamToken to delete.
     */
    where: TeamTokenWhereUniqueInput
  }

  /**
   * TeamToken deleteMany
   */
  export type TeamTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TeamTokens to delete
     */
    where?: TeamTokenWhereInput
    /**
     * Limit how many TeamTokens to delete.
     */
    limit?: number
  }

  /**
   * TeamToken without action
   */
  export type TeamTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamToken
     */
    select?: TeamTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TeamToken
     */
    omit?: TeamTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamTokenInclude<ExtArgs> | null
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
  }

  export type ContestSumAggregateOutputType = {
    size: number | null
  }

  export type ContestMinAggregateOutputType = {
    id: string | null
    name: string | null
    onChainAddress: string | null
    format: $Enums.ContestFormat | null
    size: number | null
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
    startTime: number
    endTime: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ContestAvgAggregateInputType = {
    size?: true
  }

  export type ContestSumAggregateInputType = {
    size?: true
  }

  export type ContestMinAggregateInputType = {
    id?: true
    name?: true
    onChainAddress?: true
    format?: true
    size?: true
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
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contestTokens?: boolean | Contest$contestTokensArgs<ExtArgs>
    contestEntries?: boolean | Contest$contestEntriesArgs<ExtArgs>
    tokenScores?: boolean | Contest$tokenScoresArgs<ExtArgs>
    _count?: boolean | ContestCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contest"]>

  export type ContestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    onChainAddress?: boolean
    format?: boolean
    size?: boolean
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
    startTime?: boolean
    endTime?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "onChainAddress" | "format" | "size" | "startTime" | "endTime" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["contest"]>
  export type ContestInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contestTokens?: boolean | Contest$contestTokensArgs<ExtArgs>
    contestEntries?: boolean | Contest$contestEntriesArgs<ExtArgs>
    tokenScores?: boolean | Contest$tokenScoresArgs<ExtArgs>
    _count?: boolean | ContestCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContestIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ContestIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ContestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contest"
    objects: {
      contestTokens: Prisma.$ContestTokenPayload<ExtArgs>[]
      contestEntries: Prisma.$ContestEntryPayload<ExtArgs>[]
      tokenScores: Prisma.$TokenScorePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      onChainAddress: string
      format: $Enums.ContestFormat
      size: number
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
    tokenScores<T extends Contest$tokenScoresArgs<ExtArgs> = {}>(args?: Subset<T, Contest$tokenScoresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Contest.tokenScores
   */
  export type Contest$tokenScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    where?: TokenScoreWhereInput
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    cursor?: TokenScoreWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TokenScoreScalarFieldEnum | TokenScoreScalarFieldEnum[]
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
    _min: ContestTokenMinAggregateOutputType | null
    _max: ContestTokenMaxAggregateOutputType | null
  }

  export type ContestTokenMinAggregateOutputType = {
    id: string | null
    tokenId: string | null
    contestId: string | null
  }

  export type ContestTokenMaxAggregateOutputType = {
    id: string | null
    tokenId: string | null
    contestId: string | null
  }

  export type ContestTokenCountAggregateOutputType = {
    id: number
    tokenId: number
    contestId: number
    _all: number
  }


  export type ContestTokenMinAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
  }

  export type ContestTokenMaxAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
  }

  export type ContestTokenCountAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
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
    _min?: ContestTokenMinAggregateInputType
    _max?: ContestTokenMaxAggregateInputType
  }

  export type ContestTokenGroupByOutputType = {
    id: string
    tokenId: string
    contestId: string
    _count: ContestTokenCountAggregateOutputType | null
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
    tokenId?: boolean
    contestId?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestToken"]>

  export type ContestTokenSelectScalar = {
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
  }

  export type ContestTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tokenId" | "contestId", ExtArgs["result"]["contestToken"]>
  export type ContestTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }

  export type $ContestTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ContestToken"
    objects: {
      token: Prisma.$TokenPayload<ExtArgs>
      contest: Prisma.$ContestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tokenId: string
      contestId: string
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
    token<T extends TokenDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TokenDefaultArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
    readonly tokenId: FieldRef<"ContestToken", 'String'>
    readonly contestId: FieldRef<"ContestToken", 'String'>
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
    userId: string | null
    teamId: string | null
    contestId: string | null
    totalPoints: number | null
    joinedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContestEntryMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    teamId: string | null
    contestId: string | null
    totalPoints: number | null
    joinedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContestEntryCountAggregateOutputType = {
    id: number
    userId: number
    teamId: number
    contestId: number
    totalPoints: number
    joinedAt: number
    createdAt: number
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
    userId?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContestEntryMaxAggregateInputType = {
    id?: true
    userId?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContestEntryCountAggregateInputType = {
    id?: true
    userId?: true
    teamId?: true
    contestId?: true
    totalPoints?: true
    joinedAt?: true
    createdAt?: true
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
    userId: string
    teamId: string
    contestId: string
    totalPoints: number
    joinedAt: Date
    createdAt: Date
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
    userId?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contestEntry"]>

  export type ContestEntrySelectScalar = {
    id?: boolean
    userId?: boolean
    teamId?: boolean
    contestId?: boolean
    totalPoints?: boolean
    joinedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContestEntryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "teamId" | "contestId" | "totalPoints" | "joinedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["contestEntry"]>
  export type ContestEntryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestEntryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type ContestEntryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    team?: boolean | TeamDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }

  export type $ContestEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ContestEntry"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      team: Prisma.$TeamPayload<ExtArgs>
      contest: Prisma.$ContestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      teamId: string
      contestId: string
      totalPoints: number
      joinedAt: Date
      createdAt: Date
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
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
    readonly userId: FieldRef<"ContestEntry", 'String'>
    readonly teamId: FieldRef<"ContestEntry", 'String'>
    readonly contestId: FieldRef<"ContestEntry", 'String'>
    readonly totalPoints: FieldRef<"ContestEntry", 'Int'>
    readonly joinedAt: FieldRef<"ContestEntry", 'DateTime'>
    readonly createdAt: FieldRef<"ContestEntry", 'DateTime'>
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
   * Model TokenScore
   */

  export type AggregateTokenScore = {
    _count: TokenScoreCountAggregateOutputType | null
    _avg: TokenScoreAvgAggregateOutputType | null
    _sum: TokenScoreSumAggregateOutputType | null
    _min: TokenScoreMinAggregateOutputType | null
    _max: TokenScoreMaxAggregateOutputType | null
  }

  export type TokenScoreAvgAggregateOutputType = {
    points: number | null
  }

  export type TokenScoreSumAggregateOutputType = {
    points: number | null
  }

  export type TokenScoreMinAggregateOutputType = {
    id: string | null
    tokenId: string | null
    contestId: string | null
    points: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TokenScoreMaxAggregateOutputType = {
    id: string | null
    tokenId: string | null
    contestId: string | null
    points: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TokenScoreCountAggregateOutputType = {
    id: number
    tokenId: number
    contestId: number
    points: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TokenScoreAvgAggregateInputType = {
    points?: true
  }

  export type TokenScoreSumAggregateInputType = {
    points?: true
  }

  export type TokenScoreMinAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
    points?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TokenScoreMaxAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
    points?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TokenScoreCountAggregateInputType = {
    id?: true
    tokenId?: true
    contestId?: true
    points?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TokenScoreAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TokenScore to aggregate.
     */
    where?: TokenScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenScores to fetch.
     */
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TokenScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TokenScores
    **/
    _count?: true | TokenScoreCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TokenScoreAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TokenScoreSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TokenScoreMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TokenScoreMaxAggregateInputType
  }

  export type GetTokenScoreAggregateType<T extends TokenScoreAggregateArgs> = {
        [P in keyof T & keyof AggregateTokenScore]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTokenScore[P]>
      : GetScalarType<T[P], AggregateTokenScore[P]>
  }




  export type TokenScoreGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TokenScoreWhereInput
    orderBy?: TokenScoreOrderByWithAggregationInput | TokenScoreOrderByWithAggregationInput[]
    by: TokenScoreScalarFieldEnum[] | TokenScoreScalarFieldEnum
    having?: TokenScoreScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TokenScoreCountAggregateInputType | true
    _avg?: TokenScoreAvgAggregateInputType
    _sum?: TokenScoreSumAggregateInputType
    _min?: TokenScoreMinAggregateInputType
    _max?: TokenScoreMaxAggregateInputType
  }

  export type TokenScoreGroupByOutputType = {
    id: string
    tokenId: string
    contestId: string
    points: number
    createdAt: Date
    updatedAt: Date
    _count: TokenScoreCountAggregateOutputType | null
    _avg: TokenScoreAvgAggregateOutputType | null
    _sum: TokenScoreSumAggregateOutputType | null
    _min: TokenScoreMinAggregateOutputType | null
    _max: TokenScoreMaxAggregateOutputType | null
  }

  type GetTokenScoreGroupByPayload<T extends TokenScoreGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TokenScoreGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TokenScoreGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TokenScoreGroupByOutputType[P]>
            : GetScalarType<T[P], TokenScoreGroupByOutputType[P]>
        }
      >
    >


  export type TokenScoreSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    points?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenScore"]>

  export type TokenScoreSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    points?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenScore"]>

  export type TokenScoreSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    points?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tokenScore"]>

  export type TokenScoreSelectScalar = {
    id?: boolean
    tokenId?: boolean
    contestId?: boolean
    points?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TokenScoreOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tokenId" | "contestId" | "points" | "createdAt" | "updatedAt", ExtArgs["result"]["tokenScore"]>
  export type TokenScoreInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type TokenScoreIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }
  export type TokenScoreIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    token?: boolean | TokenDefaultArgs<ExtArgs>
    contest?: boolean | ContestDefaultArgs<ExtArgs>
  }

  export type $TokenScorePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TokenScore"
    objects: {
      token: Prisma.$TokenPayload<ExtArgs>
      contest: Prisma.$ContestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tokenId: string
      contestId: string
      points: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tokenScore"]>
    composites: {}
  }

  type TokenScoreGetPayload<S extends boolean | null | undefined | TokenScoreDefaultArgs> = $Result.GetResult<Prisma.$TokenScorePayload, S>

  type TokenScoreCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TokenScoreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TokenScoreCountAggregateInputType | true
    }

  export interface TokenScoreDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TokenScore'], meta: { name: 'TokenScore' } }
    /**
     * Find zero or one TokenScore that matches the filter.
     * @param {TokenScoreFindUniqueArgs} args - Arguments to find a TokenScore
     * @example
     * // Get one TokenScore
     * const tokenScore = await prisma.tokenScore.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TokenScoreFindUniqueArgs>(args: SelectSubset<T, TokenScoreFindUniqueArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TokenScore that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TokenScoreFindUniqueOrThrowArgs} args - Arguments to find a TokenScore
     * @example
     * // Get one TokenScore
     * const tokenScore = await prisma.tokenScore.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TokenScoreFindUniqueOrThrowArgs>(args: SelectSubset<T, TokenScoreFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TokenScore that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreFindFirstArgs} args - Arguments to find a TokenScore
     * @example
     * // Get one TokenScore
     * const tokenScore = await prisma.tokenScore.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TokenScoreFindFirstArgs>(args?: SelectSubset<T, TokenScoreFindFirstArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TokenScore that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreFindFirstOrThrowArgs} args - Arguments to find a TokenScore
     * @example
     * // Get one TokenScore
     * const tokenScore = await prisma.tokenScore.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TokenScoreFindFirstOrThrowArgs>(args?: SelectSubset<T, TokenScoreFindFirstOrThrowArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TokenScores that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TokenScores
     * const tokenScores = await prisma.tokenScore.findMany()
     * 
     * // Get first 10 TokenScores
     * const tokenScores = await prisma.tokenScore.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tokenScoreWithIdOnly = await prisma.tokenScore.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TokenScoreFindManyArgs>(args?: SelectSubset<T, TokenScoreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TokenScore.
     * @param {TokenScoreCreateArgs} args - Arguments to create a TokenScore.
     * @example
     * // Create one TokenScore
     * const TokenScore = await prisma.tokenScore.create({
     *   data: {
     *     // ... data to create a TokenScore
     *   }
     * })
     * 
     */
    create<T extends TokenScoreCreateArgs>(args: SelectSubset<T, TokenScoreCreateArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TokenScores.
     * @param {TokenScoreCreateManyArgs} args - Arguments to create many TokenScores.
     * @example
     * // Create many TokenScores
     * const tokenScore = await prisma.tokenScore.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TokenScoreCreateManyArgs>(args?: SelectSubset<T, TokenScoreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TokenScores and returns the data saved in the database.
     * @param {TokenScoreCreateManyAndReturnArgs} args - Arguments to create many TokenScores.
     * @example
     * // Create many TokenScores
     * const tokenScore = await prisma.tokenScore.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TokenScores and only return the `id`
     * const tokenScoreWithIdOnly = await prisma.tokenScore.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TokenScoreCreateManyAndReturnArgs>(args?: SelectSubset<T, TokenScoreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TokenScore.
     * @param {TokenScoreDeleteArgs} args - Arguments to delete one TokenScore.
     * @example
     * // Delete one TokenScore
     * const TokenScore = await prisma.tokenScore.delete({
     *   where: {
     *     // ... filter to delete one TokenScore
     *   }
     * })
     * 
     */
    delete<T extends TokenScoreDeleteArgs>(args: SelectSubset<T, TokenScoreDeleteArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TokenScore.
     * @param {TokenScoreUpdateArgs} args - Arguments to update one TokenScore.
     * @example
     * // Update one TokenScore
     * const tokenScore = await prisma.tokenScore.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TokenScoreUpdateArgs>(args: SelectSubset<T, TokenScoreUpdateArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TokenScores.
     * @param {TokenScoreDeleteManyArgs} args - Arguments to filter TokenScores to delete.
     * @example
     * // Delete a few TokenScores
     * const { count } = await prisma.tokenScore.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TokenScoreDeleteManyArgs>(args?: SelectSubset<T, TokenScoreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TokenScores.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TokenScores
     * const tokenScore = await prisma.tokenScore.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TokenScoreUpdateManyArgs>(args: SelectSubset<T, TokenScoreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TokenScores and returns the data updated in the database.
     * @param {TokenScoreUpdateManyAndReturnArgs} args - Arguments to update many TokenScores.
     * @example
     * // Update many TokenScores
     * const tokenScore = await prisma.tokenScore.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TokenScores and only return the `id`
     * const tokenScoreWithIdOnly = await prisma.tokenScore.updateManyAndReturn({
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
    updateManyAndReturn<T extends TokenScoreUpdateManyAndReturnArgs>(args: SelectSubset<T, TokenScoreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TokenScore.
     * @param {TokenScoreUpsertArgs} args - Arguments to update or create a TokenScore.
     * @example
     * // Update or create a TokenScore
     * const tokenScore = await prisma.tokenScore.upsert({
     *   create: {
     *     // ... data to create a TokenScore
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TokenScore we want to update
     *   }
     * })
     */
    upsert<T extends TokenScoreUpsertArgs>(args: SelectSubset<T, TokenScoreUpsertArgs<ExtArgs>>): Prisma__TokenScoreClient<$Result.GetResult<Prisma.$TokenScorePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TokenScores.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreCountArgs} args - Arguments to filter TokenScores to count.
     * @example
     * // Count the number of TokenScores
     * const count = await prisma.tokenScore.count({
     *   where: {
     *     // ... the filter for the TokenScores we want to count
     *   }
     * })
    **/
    count<T extends TokenScoreCountArgs>(
      args?: Subset<T, TokenScoreCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TokenScoreCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TokenScore.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TokenScoreAggregateArgs>(args: Subset<T, TokenScoreAggregateArgs>): Prisma.PrismaPromise<GetTokenScoreAggregateType<T>>

    /**
     * Group by TokenScore.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TokenScoreGroupByArgs} args - Group by arguments.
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
      T extends TokenScoreGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TokenScoreGroupByArgs['orderBy'] }
        : { orderBy?: TokenScoreGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TokenScoreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTokenScoreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TokenScore model
   */
  readonly fields: TokenScoreFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TokenScore.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TokenScoreClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    token<T extends TokenDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TokenDefaultArgs<ExtArgs>>): Prisma__TokenClient<$Result.GetResult<Prisma.$TokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TokenScore model
   */
  interface TokenScoreFieldRefs {
    readonly id: FieldRef<"TokenScore", 'String'>
    readonly tokenId: FieldRef<"TokenScore", 'String'>
    readonly contestId: FieldRef<"TokenScore", 'String'>
    readonly points: FieldRef<"TokenScore", 'Int'>
    readonly createdAt: FieldRef<"TokenScore", 'DateTime'>
    readonly updatedAt: FieldRef<"TokenScore", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TokenScore findUnique
   */
  export type TokenScoreFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter, which TokenScore to fetch.
     */
    where: TokenScoreWhereUniqueInput
  }

  /**
   * TokenScore findUniqueOrThrow
   */
  export type TokenScoreFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter, which TokenScore to fetch.
     */
    where: TokenScoreWhereUniqueInput
  }

  /**
   * TokenScore findFirst
   */
  export type TokenScoreFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter, which TokenScore to fetch.
     */
    where?: TokenScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenScores to fetch.
     */
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TokenScores.
     */
    cursor?: TokenScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TokenScores.
     */
    distinct?: TokenScoreScalarFieldEnum | TokenScoreScalarFieldEnum[]
  }

  /**
   * TokenScore findFirstOrThrow
   */
  export type TokenScoreFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter, which TokenScore to fetch.
     */
    where?: TokenScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenScores to fetch.
     */
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TokenScores.
     */
    cursor?: TokenScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TokenScores.
     */
    distinct?: TokenScoreScalarFieldEnum | TokenScoreScalarFieldEnum[]
  }

  /**
   * TokenScore findMany
   */
  export type TokenScoreFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter, which TokenScores to fetch.
     */
    where?: TokenScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TokenScores to fetch.
     */
    orderBy?: TokenScoreOrderByWithRelationInput | TokenScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TokenScores.
     */
    cursor?: TokenScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TokenScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TokenScores.
     */
    skip?: number
    distinct?: TokenScoreScalarFieldEnum | TokenScoreScalarFieldEnum[]
  }

  /**
   * TokenScore create
   */
  export type TokenScoreCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * The data needed to create a TokenScore.
     */
    data: XOR<TokenScoreCreateInput, TokenScoreUncheckedCreateInput>
  }

  /**
   * TokenScore createMany
   */
  export type TokenScoreCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TokenScores.
     */
    data: TokenScoreCreateManyInput | TokenScoreCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TokenScore createManyAndReturn
   */
  export type TokenScoreCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * The data used to create many TokenScores.
     */
    data: TokenScoreCreateManyInput | TokenScoreCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TokenScore update
   */
  export type TokenScoreUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * The data needed to update a TokenScore.
     */
    data: XOR<TokenScoreUpdateInput, TokenScoreUncheckedUpdateInput>
    /**
     * Choose, which TokenScore to update.
     */
    where: TokenScoreWhereUniqueInput
  }

  /**
   * TokenScore updateMany
   */
  export type TokenScoreUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TokenScores.
     */
    data: XOR<TokenScoreUpdateManyMutationInput, TokenScoreUncheckedUpdateManyInput>
    /**
     * Filter which TokenScores to update
     */
    where?: TokenScoreWhereInput
    /**
     * Limit how many TokenScores to update.
     */
    limit?: number
  }

  /**
   * TokenScore updateManyAndReturn
   */
  export type TokenScoreUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * The data used to update TokenScores.
     */
    data: XOR<TokenScoreUpdateManyMutationInput, TokenScoreUncheckedUpdateManyInput>
    /**
     * Filter which TokenScores to update
     */
    where?: TokenScoreWhereInput
    /**
     * Limit how many TokenScores to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TokenScore upsert
   */
  export type TokenScoreUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * The filter to search for the TokenScore to update in case it exists.
     */
    where: TokenScoreWhereUniqueInput
    /**
     * In case the TokenScore found by the `where` argument doesn't exist, create a new TokenScore with this data.
     */
    create: XOR<TokenScoreCreateInput, TokenScoreUncheckedCreateInput>
    /**
     * In case the TokenScore was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TokenScoreUpdateInput, TokenScoreUncheckedUpdateInput>
  }

  /**
   * TokenScore delete
   */
  export type TokenScoreDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
    /**
     * Filter which TokenScore to delete.
     */
    where: TokenScoreWhereUniqueInput
  }

  /**
   * TokenScore deleteMany
   */
  export type TokenScoreDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TokenScores to delete
     */
    where?: TokenScoreWhereInput
    /**
     * Limit how many TokenScores to delete.
     */
    limit?: number
  }

  /**
   * TokenScore without action
   */
  export type TokenScoreDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TokenScore
     */
    select?: TokenScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TokenScore
     */
    omit?: TokenScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TokenScoreInclude<ExtArgs> | null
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
    teamSize: 'teamSize',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TeamScalarFieldEnum = (typeof TeamScalarFieldEnum)[keyof typeof TeamScalarFieldEnum]


  export const TokenScalarFieldEnum: {
    id: 'id',
    coinGeckoId: 'coinGeckoId',
    name: 'name',
    symbol: 'symbol',
    image: 'image',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TokenScalarFieldEnum = (typeof TokenScalarFieldEnum)[keyof typeof TokenScalarFieldEnum]


  export const TokenMarketDataScalarFieldEnum: {
    id: 'id',
    tokenId: 'tokenId',
    currentPrice: 'currentPrice',
    ath: 'ath',
    atl: 'atl',
    totalVolume: 'totalVolume',
    high24h: 'high24h',
    low24h: 'low24h',
    marketCap: 'marketCap',
    marketCapRank: 'marketCapRank',
    totalSupply: 'totalSupply',
    maxSupply: 'maxSupply',
    capturedAt: 'capturedAt'
  };

  export type TokenMarketDataScalarFieldEnum = (typeof TokenMarketDataScalarFieldEnum)[keyof typeof TokenMarketDataScalarFieldEnum]


  export const TeamTokenScalarFieldEnum: {
    id: 'id',
    teamId: 'teamId',
    tokenId: 'tokenId'
  };

  export type TeamTokenScalarFieldEnum = (typeof TeamTokenScalarFieldEnum)[keyof typeof TeamTokenScalarFieldEnum]


  export const ContestScalarFieldEnum: {
    id: 'id',
    name: 'name',
    onChainAddress: 'onChainAddress',
    format: 'format',
    size: 'size',
    startTime: 'startTime',
    endTime: 'endTime',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContestScalarFieldEnum = (typeof ContestScalarFieldEnum)[keyof typeof ContestScalarFieldEnum]


  export const ContestTokenScalarFieldEnum: {
    id: 'id',
    tokenId: 'tokenId',
    contestId: 'contestId'
  };

  export type ContestTokenScalarFieldEnum = (typeof ContestTokenScalarFieldEnum)[keyof typeof ContestTokenScalarFieldEnum]


  export const ContestEntryScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    teamId: 'teamId',
    contestId: 'contestId',
    totalPoints: 'totalPoints',
    joinedAt: 'joinedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContestEntryScalarFieldEnum = (typeof ContestEntryScalarFieldEnum)[keyof typeof ContestEntryScalarFieldEnum]


  export const TokenScoreScalarFieldEnum: {
    id: 'id',
    tokenId: 'tokenId',
    contestId: 'contestId',
    points: 'points',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TokenScoreScalarFieldEnum = (typeof TokenScoreScalarFieldEnum)[keyof typeof TokenScoreScalarFieldEnum]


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


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'ContestFormat'
   */
  export type EnumContestFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestFormat'>
    


  /**
   * Reference to a field of type 'ContestFormat[]'
   */
  export type ListEnumContestFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestFormat[]'>
    


  /**
   * Reference to a field of type 'ContestStatus'
   */
  export type EnumContestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestStatus'>
    


  /**
   * Reference to a field of type 'ContestStatus[]'
   */
  export type ListEnumContestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContestStatus[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'TransactionStatus'
   */
  export type EnumTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionStatus'>
    


  /**
   * Reference to a field of type 'TransactionStatus[]'
   */
  export type ListEnumTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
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
    contestEntries?: ContestEntryListRelationFilter
    transactions?: TransactionListRelationFilter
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
    contestEntries?: ContestEntryOrderByRelationAggregateInput
    transactions?: TransactionOrderByRelationAggregateInput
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
    contestEntries?: ContestEntryListRelationFilter
    transactions?: TransactionListRelationFilter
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
    teamSize?: IntFilter<"Team"> | number
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    teamTokens?: TeamTokenListRelationFilter
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
    contestEntries?: ContestEntryListRelationFilter
  }

  export type TeamOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    teamSize?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    teamTokens?: TeamTokenOrderByRelationAggregateInput
    transaction?: TransactionOrderByWithRelationInput
    contestEntries?: ContestEntryOrderByRelationAggregateInput
  }

  export type TeamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    name?: StringFilter<"Team"> | string
    userId?: StringFilter<"Team"> | string
    teamSize?: IntFilter<"Team"> | number
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    teamTokens?: TeamTokenListRelationFilter
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
    contestEntries?: ContestEntryListRelationFilter
  }, "id">

  export type TeamOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    teamSize?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TeamCountOrderByAggregateInput
    _avg?: TeamAvgOrderByAggregateInput
    _max?: TeamMaxOrderByAggregateInput
    _min?: TeamMinOrderByAggregateInput
    _sum?: TeamSumOrderByAggregateInput
  }

  export type TeamScalarWhereWithAggregatesInput = {
    AND?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    OR?: TeamScalarWhereWithAggregatesInput[]
    NOT?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Team"> | string
    name?: StringWithAggregatesFilter<"Team"> | string
    userId?: StringWithAggregatesFilter<"Team"> | string
    teamSize?: IntWithAggregatesFilter<"Team"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Team"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Team"> | Date | string
  }

  export type TokenWhereInput = {
    AND?: TokenWhereInput | TokenWhereInput[]
    OR?: TokenWhereInput[]
    NOT?: TokenWhereInput | TokenWhereInput[]
    id?: StringFilter<"Token"> | string
    coinGeckoId?: StringFilter<"Token"> | string
    name?: StringFilter<"Token"> | string
    symbol?: StringFilter<"Token"> | string
    image?: StringFilter<"Token"> | string
    createdAt?: DateTimeFilter<"Token"> | Date | string
    updatedAt?: DateTimeFilter<"Token"> | Date | string
    teamTokens?: TeamTokenListRelationFilter
    tokenMarketData?: TokenMarketDataListRelationFilter
    contestTokens?: ContestTokenListRelationFilter
    tokenScores?: TokenScoreListRelationFilter
  }

  export type TokenOrderByWithRelationInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    teamTokens?: TeamTokenOrderByRelationAggregateInput
    tokenMarketData?: TokenMarketDataOrderByRelationAggregateInput
    contestTokens?: ContestTokenOrderByRelationAggregateInput
    tokenScores?: TokenScoreOrderByRelationAggregateInput
  }

  export type TokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    coinGeckoId?: string
    AND?: TokenWhereInput | TokenWhereInput[]
    OR?: TokenWhereInput[]
    NOT?: TokenWhereInput | TokenWhereInput[]
    name?: StringFilter<"Token"> | string
    symbol?: StringFilter<"Token"> | string
    image?: StringFilter<"Token"> | string
    createdAt?: DateTimeFilter<"Token"> | Date | string
    updatedAt?: DateTimeFilter<"Token"> | Date | string
    teamTokens?: TeamTokenListRelationFilter
    tokenMarketData?: TokenMarketDataListRelationFilter
    contestTokens?: ContestTokenListRelationFilter
    tokenScores?: TokenScoreListRelationFilter
  }, "id" | "coinGeckoId">

  export type TokenOrderByWithAggregationInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TokenCountOrderByAggregateInput
    _max?: TokenMaxOrderByAggregateInput
    _min?: TokenMinOrderByAggregateInput
  }

  export type TokenScalarWhereWithAggregatesInput = {
    AND?: TokenScalarWhereWithAggregatesInput | TokenScalarWhereWithAggregatesInput[]
    OR?: TokenScalarWhereWithAggregatesInput[]
    NOT?: TokenScalarWhereWithAggregatesInput | TokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Token"> | string
    coinGeckoId?: StringWithAggregatesFilter<"Token"> | string
    name?: StringWithAggregatesFilter<"Token"> | string
    symbol?: StringWithAggregatesFilter<"Token"> | string
    image?: StringWithAggregatesFilter<"Token"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Token"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Token"> | Date | string
  }

  export type TokenMarketDataWhereInput = {
    AND?: TokenMarketDataWhereInput | TokenMarketDataWhereInput[]
    OR?: TokenMarketDataWhereInput[]
    NOT?: TokenMarketDataWhereInput | TokenMarketDataWhereInput[]
    id?: StringFilter<"TokenMarketData"> | string
    tokenId?: StringFilter<"TokenMarketData"> | string
    currentPrice?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    ath?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    atl?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    totalVolume?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    high24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    low24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCap?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: IntNullableFilter<"TokenMarketData"> | number | null
    totalSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    maxSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFilter<"TokenMarketData"> | Date | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
  }

  export type TokenMarketDataOrderByWithRelationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    currentPrice?: SortOrderInput | SortOrder
    ath?: SortOrderInput | SortOrder
    atl?: SortOrderInput | SortOrder
    totalVolume?: SortOrderInput | SortOrder
    high24h?: SortOrderInput | SortOrder
    low24h?: SortOrderInput | SortOrder
    marketCap?: SortOrderInput | SortOrder
    marketCapRank?: SortOrderInput | SortOrder
    totalSupply?: SortOrderInput | SortOrder
    maxSupply?: SortOrderInput | SortOrder
    capturedAt?: SortOrder
    token?: TokenOrderByWithRelationInput
  }

  export type TokenMarketDataWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tokenId_capturedAt?: TokenMarketDataTokenIdCapturedAtCompoundUniqueInput
    AND?: TokenMarketDataWhereInput | TokenMarketDataWhereInput[]
    OR?: TokenMarketDataWhereInput[]
    NOT?: TokenMarketDataWhereInput | TokenMarketDataWhereInput[]
    tokenId?: StringFilter<"TokenMarketData"> | string
    currentPrice?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    ath?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    atl?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    totalVolume?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    high24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    low24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCap?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: IntNullableFilter<"TokenMarketData"> | number | null
    totalSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    maxSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFilter<"TokenMarketData"> | Date | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
  }, "id" | "tokenId_capturedAt">

  export type TokenMarketDataOrderByWithAggregationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    currentPrice?: SortOrderInput | SortOrder
    ath?: SortOrderInput | SortOrder
    atl?: SortOrderInput | SortOrder
    totalVolume?: SortOrderInput | SortOrder
    high24h?: SortOrderInput | SortOrder
    low24h?: SortOrderInput | SortOrder
    marketCap?: SortOrderInput | SortOrder
    marketCapRank?: SortOrderInput | SortOrder
    totalSupply?: SortOrderInput | SortOrder
    maxSupply?: SortOrderInput | SortOrder
    capturedAt?: SortOrder
    _count?: TokenMarketDataCountOrderByAggregateInput
    _avg?: TokenMarketDataAvgOrderByAggregateInput
    _max?: TokenMarketDataMaxOrderByAggregateInput
    _min?: TokenMarketDataMinOrderByAggregateInput
    _sum?: TokenMarketDataSumOrderByAggregateInput
  }

  export type TokenMarketDataScalarWhereWithAggregatesInput = {
    AND?: TokenMarketDataScalarWhereWithAggregatesInput | TokenMarketDataScalarWhereWithAggregatesInput[]
    OR?: TokenMarketDataScalarWhereWithAggregatesInput[]
    NOT?: TokenMarketDataScalarWhereWithAggregatesInput | TokenMarketDataScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TokenMarketData"> | string
    tokenId?: StringWithAggregatesFilter<"TokenMarketData"> | string
    currentPrice?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    ath?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    atl?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    totalVolume?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    high24h?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    low24h?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCap?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: IntNullableWithAggregatesFilter<"TokenMarketData"> | number | null
    totalSupply?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    maxSupply?: DecimalNullableWithAggregatesFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeWithAggregatesFilter<"TokenMarketData"> | Date | string
  }

  export type TeamTokenWhereInput = {
    AND?: TeamTokenWhereInput | TeamTokenWhereInput[]
    OR?: TeamTokenWhereInput[]
    NOT?: TeamTokenWhereInput | TeamTokenWhereInput[]
    id?: StringFilter<"TeamToken"> | string
    teamId?: StringFilter<"TeamToken"> | string
    tokenId?: StringFilter<"TeamToken"> | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
  }

  export type TeamTokenOrderByWithRelationInput = {
    id?: SortOrder
    teamId?: SortOrder
    tokenId?: SortOrder
    team?: TeamOrderByWithRelationInput
    token?: TokenOrderByWithRelationInput
  }

  export type TeamTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    teamId_tokenId?: TeamTokenTeamIdTokenIdCompoundUniqueInput
    AND?: TeamTokenWhereInput | TeamTokenWhereInput[]
    OR?: TeamTokenWhereInput[]
    NOT?: TeamTokenWhereInput | TeamTokenWhereInput[]
    teamId?: StringFilter<"TeamToken"> | string
    tokenId?: StringFilter<"TeamToken"> | string
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
  }, "id" | "teamId_tokenId">

  export type TeamTokenOrderByWithAggregationInput = {
    id?: SortOrder
    teamId?: SortOrder
    tokenId?: SortOrder
    _count?: TeamTokenCountOrderByAggregateInput
    _max?: TeamTokenMaxOrderByAggregateInput
    _min?: TeamTokenMinOrderByAggregateInput
  }

  export type TeamTokenScalarWhereWithAggregatesInput = {
    AND?: TeamTokenScalarWhereWithAggregatesInput | TeamTokenScalarWhereWithAggregatesInput[]
    OR?: TeamTokenScalarWhereWithAggregatesInput[]
    NOT?: TeamTokenScalarWhereWithAggregatesInput | TeamTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TeamToken"> | string
    teamId?: StringWithAggregatesFilter<"TeamToken"> | string
    tokenId?: StringWithAggregatesFilter<"TeamToken"> | string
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
    startTime?: DateTimeFilter<"Contest"> | Date | string
    endTime?: DateTimeFilter<"Contest"> | Date | string
    status?: EnumContestStatusFilter<"Contest"> | $Enums.ContestStatus
    createdAt?: DateTimeFilter<"Contest"> | Date | string
    updatedAt?: DateTimeFilter<"Contest"> | Date | string
    contestTokens?: ContestTokenListRelationFilter
    contestEntries?: ContestEntryListRelationFilter
    tokenScores?: TokenScoreListRelationFilter
  }

  export type ContestOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contestTokens?: ContestTokenOrderByRelationAggregateInput
    contestEntries?: ContestEntryOrderByRelationAggregateInput
    tokenScores?: TokenScoreOrderByRelationAggregateInput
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
    startTime?: DateTimeFilter<"Contest"> | Date | string
    endTime?: DateTimeFilter<"Contest"> | Date | string
    status?: EnumContestStatusFilter<"Contest"> | $Enums.ContestStatus
    createdAt?: DateTimeFilter<"Contest"> | Date | string
    updatedAt?: DateTimeFilter<"Contest"> | Date | string
    contestTokens?: ContestTokenListRelationFilter
    contestEntries?: ContestEntryListRelationFilter
    tokenScores?: TokenScoreListRelationFilter
  }, "id" | "onChainAddress">

  export type ContestOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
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
    tokenId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }

  export type ContestTokenOrderByWithRelationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    token?: TokenOrderByWithRelationInput
    contest?: ContestOrderByWithRelationInput
  }

  export type ContestTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    contestId_tokenId?: ContestTokenContestIdTokenIdCompoundUniqueInput
    AND?: ContestTokenWhereInput | ContestTokenWhereInput[]
    OR?: ContestTokenWhereInput[]
    NOT?: ContestTokenWhereInput | ContestTokenWhereInput[]
    tokenId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }, "id" | "contestId_tokenId">

  export type ContestTokenOrderByWithAggregationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    _count?: ContestTokenCountOrderByAggregateInput
    _max?: ContestTokenMaxOrderByAggregateInput
    _min?: ContestTokenMinOrderByAggregateInput
  }

  export type ContestTokenScalarWhereWithAggregatesInput = {
    AND?: ContestTokenScalarWhereWithAggregatesInput | ContestTokenScalarWhereWithAggregatesInput[]
    OR?: ContestTokenScalarWhereWithAggregatesInput[]
    NOT?: ContestTokenScalarWhereWithAggregatesInput | ContestTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ContestToken"> | string
    tokenId?: StringWithAggregatesFilter<"ContestToken"> | string
    contestId?: StringWithAggregatesFilter<"ContestToken"> | string
  }

  export type ContestEntryWhereInput = {
    AND?: ContestEntryWhereInput | ContestEntryWhereInput[]
    OR?: ContestEntryWhereInput[]
    NOT?: ContestEntryWhereInput | ContestEntryWhereInput[]
    id?: StringFilter<"ContestEntry"> | string
    userId?: StringFilter<"ContestEntry"> | string
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    createdAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }

  export type ContestEntryOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    team?: TeamOrderByWithRelationInput
    contest?: ContestOrderByWithRelationInput
  }

  export type ContestEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    teamId_contestId?: ContestEntryTeamIdContestIdCompoundUniqueInput
    AND?: ContestEntryWhereInput | ContestEntryWhereInput[]
    OR?: ContestEntryWhereInput[]
    NOT?: ContestEntryWhereInput | ContestEntryWhereInput[]
    userId?: StringFilter<"ContestEntry"> | string
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    createdAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }, "id" | "teamId_contestId">

  export type ContestEntryOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    createdAt?: SortOrder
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
    userId?: StringWithAggregatesFilter<"ContestEntry"> | string
    teamId?: StringWithAggregatesFilter<"ContestEntry"> | string
    contestId?: StringWithAggregatesFilter<"ContestEntry"> | string
    totalPoints?: IntWithAggregatesFilter<"ContestEntry"> | number
    joinedAt?: DateTimeWithAggregatesFilter<"ContestEntry"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ContestEntry"> | Date | string
  }

  export type TokenScoreWhereInput = {
    AND?: TokenScoreWhereInput | TokenScoreWhereInput[]
    OR?: TokenScoreWhereInput[]
    NOT?: TokenScoreWhereInput | TokenScoreWhereInput[]
    id?: StringFilter<"TokenScore"> | string
    tokenId?: StringFilter<"TokenScore"> | string
    contestId?: StringFilter<"TokenScore"> | string
    points?: IntFilter<"TokenScore"> | number
    createdAt?: DateTimeFilter<"TokenScore"> | Date | string
    updatedAt?: DateTimeFilter<"TokenScore"> | Date | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }

  export type TokenScoreOrderByWithRelationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    points?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    token?: TokenOrderByWithRelationInput
    contest?: ContestOrderByWithRelationInput
  }

  export type TokenScoreWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    contestId_tokenId?: TokenScoreContestIdTokenIdCompoundUniqueInput
    AND?: TokenScoreWhereInput | TokenScoreWhereInput[]
    OR?: TokenScoreWhereInput[]
    NOT?: TokenScoreWhereInput | TokenScoreWhereInput[]
    tokenId?: StringFilter<"TokenScore"> | string
    contestId?: StringFilter<"TokenScore"> | string
    points?: IntFilter<"TokenScore"> | number
    createdAt?: DateTimeFilter<"TokenScore"> | Date | string
    updatedAt?: DateTimeFilter<"TokenScore"> | Date | string
    token?: XOR<TokenScalarRelationFilter, TokenWhereInput>
    contest?: XOR<ContestScalarRelationFilter, ContestWhereInput>
  }, "id" | "contestId_tokenId">

  export type TokenScoreOrderByWithAggregationInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    points?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TokenScoreCountOrderByAggregateInput
    _avg?: TokenScoreAvgOrderByAggregateInput
    _max?: TokenScoreMaxOrderByAggregateInput
    _min?: TokenScoreMinOrderByAggregateInput
    _sum?: TokenScoreSumOrderByAggregateInput
  }

  export type TokenScoreScalarWhereWithAggregatesInput = {
    AND?: TokenScoreScalarWhereWithAggregatesInput | TokenScoreScalarWhereWithAggregatesInput[]
    OR?: TokenScoreScalarWhereWithAggregatesInput[]
    NOT?: TokenScoreScalarWhereWithAggregatesInput | TokenScoreScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TokenScore"> | string
    tokenId?: StringWithAggregatesFilter<"TokenScore"> | string
    contestId?: StringWithAggregatesFilter<"TokenScore"> | string
    points?: IntWithAggregatesFilter<"TokenScore"> | number
    createdAt?: DateTimeWithAggregatesFilter<"TokenScore"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TokenScore"> | Date | string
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
    contestEntries?: ContestEntryCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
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
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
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
    contestEntries?: ContestEntryUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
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
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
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
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    teamTokens?: TeamTokenCreateNestedManyWithoutTeamInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateInput = {
    id?: string
    name: string
    userId: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTeamInput
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    teamTokens?: TeamTokenUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamCreateManyInput = {
    id?: string
    name: string
    userId: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenCreateInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreCreateNestedManyWithoutTokenInput
  }

  export type TokenUncheckedCreateInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataUncheckedCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutTokenInput
  }

  export type TokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutTokenNestedInput
  }

  export type TokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUncheckedUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutTokenNestedInput
  }

  export type TokenCreateManyInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenMarketDataCreateInput = {
    id?: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
    token: TokenCreateNestedOneWithoutTokenMarketDataInput
  }

  export type TokenMarketDataUncheckedCreateInput = {
    id?: string
    tokenId: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
  }

  export type TokenMarketDataUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: TokenUpdateOneRequiredWithoutTokenMarketDataNestedInput
  }

  export type TokenMarketDataUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenMarketDataCreateManyInput = {
    id?: string
    tokenId: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
  }

  export type TokenMarketDataUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenMarketDataUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamTokenCreateInput = {
    id?: string
    team: TeamCreateNestedOneWithoutTeamTokensInput
    token: TokenCreateNestedOneWithoutTeamTokensInput
  }

  export type TeamTokenUncheckedCreateInput = {
    id?: string
    teamId: string
    tokenId: string
  }

  export type TeamTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    team?: TeamUpdateOneRequiredWithoutTeamTokensNestedInput
    token?: TokenUpdateOneRequiredWithoutTeamTokensNestedInput
  }

  export type TeamTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type TeamTokenCreateManyInput = {
    id?: string
    teamId: string
    tokenId: string
  }

  export type TeamTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type TeamTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestCreateInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutContestNestedInput
  }

  export type ContestCreateManyInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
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
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestTokenCreateInput = {
    id?: string
    token: TokenCreateNestedOneWithoutContestTokensInput
    contest: ContestCreateNestedOneWithoutContestTokensInput
  }

  export type ContestTokenUncheckedCreateInput = {
    id?: string
    tokenId: string
    contestId: string
  }

  export type ContestTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: TokenUpdateOneRequiredWithoutContestTokensNestedInput
    contest?: ContestUpdateOneRequiredWithoutContestTokensNestedInput
  }

  export type ContestTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestTokenCreateManyInput = {
    id?: string
    tokenId: string
    contestId: string
  }

  export type ContestTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ContestTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestEntryCreateInput = {
    id?: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutContestEntriesInput
    team: TeamCreateNestedOneWithoutContestEntriesInput
    contest: ContestCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateInput = {
    id?: string
    userId: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutContestEntriesNestedInput
    team?: TeamUpdateOneRequiredWithoutContestEntriesNestedInput
    contest?: ContestUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryCreateManyInput = {
    id?: string
    userId: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreCreateInput = {
    id?: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    token: TokenCreateNestedOneWithoutTokenScoresInput
    contest: ContestCreateNestedOneWithoutTokenScoresInput
  }

  export type TokenScoreUncheckedCreateInput = {
    id?: string
    tokenId: string
    contestId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenScoreUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: TokenUpdateOneRequiredWithoutTokenScoresNestedInput
    contest?: ContestUpdateOneRequiredWithoutTokenScoresNestedInput
  }

  export type TokenScoreUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreCreateManyInput = {
    id?: string
    tokenId: string
    contestId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenScoreUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type ContestEntryListRelationFilter = {
    every?: ContestEntryWhereInput
    some?: ContestEntryWhereInput
    none?: ContestEntryWhereInput
  }

  export type TransactionListRelationFilter = {
    every?: TransactionWhereInput
    some?: TransactionWhereInput
    none?: TransactionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TeamOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContestEntryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionOrderByRelationAggregateInput = {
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

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type TeamTokenListRelationFilter = {
    every?: TeamTokenWhereInput
    some?: TeamTokenWhereInput
    none?: TeamTokenWhereInput
  }

  export type TransactionNullableScalarRelationFilter = {
    is?: TransactionWhereInput | null
    isNot?: TransactionWhereInput | null
  }

  export type TeamTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    teamSize?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeamAvgOrderByAggregateInput = {
    teamSize?: SortOrder
  }

  export type TeamMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    teamSize?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeamMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    teamSize?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TeamSumOrderByAggregateInput = {
    teamSize?: SortOrder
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

  export type TokenMarketDataListRelationFilter = {
    every?: TokenMarketDataWhereInput
    some?: TokenMarketDataWhereInput
    none?: TokenMarketDataWhereInput
  }

  export type ContestTokenListRelationFilter = {
    every?: ContestTokenWhereInput
    some?: ContestTokenWhereInput
    none?: ContestTokenWhereInput
  }

  export type TokenScoreListRelationFilter = {
    every?: TokenScoreWhereInput
    some?: TokenScoreWhereInput
    none?: TokenScoreWhereInput
  }

  export type TokenMarketDataOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContestTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TokenScoreOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TokenCountOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TokenMaxOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TokenMinOrderByAggregateInput = {
    id?: SortOrder
    coinGeckoId?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type TokenScalarRelationFilter = {
    is?: TokenWhereInput
    isNot?: TokenWhereInput
  }

  export type TokenMarketDataTokenIdCapturedAtCompoundUniqueInput = {
    tokenId: string
    capturedAt: Date | string
  }

  export type TokenMarketDataCountOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    currentPrice?: SortOrder
    ath?: SortOrder
    atl?: SortOrder
    totalVolume?: SortOrder
    high24h?: SortOrder
    low24h?: SortOrder
    marketCap?: SortOrder
    marketCapRank?: SortOrder
    totalSupply?: SortOrder
    maxSupply?: SortOrder
    capturedAt?: SortOrder
  }

  export type TokenMarketDataAvgOrderByAggregateInput = {
    currentPrice?: SortOrder
    ath?: SortOrder
    atl?: SortOrder
    totalVolume?: SortOrder
    high24h?: SortOrder
    low24h?: SortOrder
    marketCap?: SortOrder
    marketCapRank?: SortOrder
    totalSupply?: SortOrder
    maxSupply?: SortOrder
  }

  export type TokenMarketDataMaxOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    currentPrice?: SortOrder
    ath?: SortOrder
    atl?: SortOrder
    totalVolume?: SortOrder
    high24h?: SortOrder
    low24h?: SortOrder
    marketCap?: SortOrder
    marketCapRank?: SortOrder
    totalSupply?: SortOrder
    maxSupply?: SortOrder
    capturedAt?: SortOrder
  }

  export type TokenMarketDataMinOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    currentPrice?: SortOrder
    ath?: SortOrder
    atl?: SortOrder
    totalVolume?: SortOrder
    high24h?: SortOrder
    low24h?: SortOrder
    marketCap?: SortOrder
    marketCapRank?: SortOrder
    totalSupply?: SortOrder
    maxSupply?: SortOrder
    capturedAt?: SortOrder
  }

  export type TokenMarketDataSumOrderByAggregateInput = {
    currentPrice?: SortOrder
    ath?: SortOrder
    atl?: SortOrder
    totalVolume?: SortOrder
    high24h?: SortOrder
    low24h?: SortOrder
    marketCap?: SortOrder
    marketCapRank?: SortOrder
    totalSupply?: SortOrder
    maxSupply?: SortOrder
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

  export type TeamScalarRelationFilter = {
    is?: TeamWhereInput
    isNot?: TeamWhereInput
  }

  export type TeamTokenTeamIdTokenIdCompoundUniqueInput = {
    teamId: string
    tokenId: string
  }

  export type TeamTokenCountOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    tokenId?: SortOrder
  }

  export type TeamTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    tokenId?: SortOrder
  }

  export type TeamTokenMinOrderByAggregateInput = {
    id?: SortOrder
    teamId?: SortOrder
    tokenId?: SortOrder
  }

  export type EnumContestFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatFilter<$PrismaModel> | $Enums.ContestFormat
  }

  export type EnumContestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusFilter<$PrismaModel> | $Enums.ContestStatus
  }

  export type ContestCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestAvgOrderByAggregateInput = {
    size?: SortOrder
  }

  export type ContestMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    onChainAddress?: SortOrder
    format?: SortOrder
    size?: SortOrder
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
    startTime?: SortOrder
    endTime?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestSumOrderByAggregateInput = {
    size?: SortOrder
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

  export type EnumContestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestStatusFilter<$PrismaModel>
    _max?: NestedEnumContestStatusFilter<$PrismaModel>
  }

  export type ContestScalarRelationFilter = {
    is?: ContestWhereInput
    isNot?: ContestWhereInput
  }

  export type ContestTokenContestIdTokenIdCompoundUniqueInput = {
    contestId: string
    tokenId: string
  }

  export type ContestTokenCountOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
  }

  export type ContestTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
  }

  export type ContestTokenMinOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
  }

  export type ContestEntryTeamIdContestIdCompoundUniqueInput = {
    teamId: string
    contestId: string
  }

  export type ContestEntryCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntryAvgOrderByAggregateInput = {
    totalPoints?: SortOrder
  }

  export type ContestEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntryMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    teamId?: SortOrder
    contestId?: SortOrder
    totalPoints?: SortOrder
    joinedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContestEntrySumOrderByAggregateInput = {
    totalPoints?: SortOrder
  }

  export type TokenScoreContestIdTokenIdCompoundUniqueInput = {
    contestId: string
    tokenId: string
  }

  export type TokenScoreCountOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    points?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TokenScoreAvgOrderByAggregateInput = {
    points?: SortOrder
  }

  export type TokenScoreMaxOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    points?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TokenScoreMinOrderByAggregateInput = {
    id?: SortOrder
    tokenId?: SortOrder
    contestId?: SortOrder
    points?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TokenScoreSumOrderByAggregateInput = {
    points?: SortOrder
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

  export type EnumTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusFilter<$PrismaModel> | $Enums.TransactionStatus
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

  export type EnumTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumTransactionStatusFilter<$PrismaModel>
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

  export type TeamCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
  }

  export type ContestEntryCreateNestedManyWithoutUserInput = {
    create?: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput> | ContestEntryCreateWithoutUserInput[] | ContestEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutUserInput | ContestEntryCreateOrConnectWithoutUserInput[]
    createMany?: ContestEntryCreateManyUserInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type TransactionCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TeamUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput> | TeamCreateWithoutUserInput[] | TeamUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TeamCreateOrConnectWithoutUserInput | TeamCreateOrConnectWithoutUserInput[]
    createMany?: TeamCreateManyUserInputEnvelope
    connect?: TeamWhereUniqueInput | TeamWhereUniqueInput[]
  }

  export type ContestEntryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput> | ContestEntryCreateWithoutUserInput[] | ContestEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutUserInput | ContestEntryCreateOrConnectWithoutUserInput[]
    createMany?: ContestEntryCreateManyUserInputEnvelope
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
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

  export type ContestEntryUpdateManyWithoutUserNestedInput = {
    create?: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput> | ContestEntryCreateWithoutUserInput[] | ContestEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutUserInput | ContestEntryCreateOrConnectWithoutUserInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutUserInput | ContestEntryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ContestEntryCreateManyUserInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutUserInput | ContestEntryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutUserInput | ContestEntryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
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

  export type ContestEntryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput> | ContestEntryCreateWithoutUserInput[] | ContestEntryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ContestEntryCreateOrConnectWithoutUserInput | ContestEntryCreateOrConnectWithoutUserInput[]
    upsert?: ContestEntryUpsertWithWhereUniqueWithoutUserInput | ContestEntryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ContestEntryCreateManyUserInputEnvelope
    set?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    disconnect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    delete?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    connect?: ContestEntryWhereUniqueInput | ContestEntryWhereUniqueInput[]
    update?: ContestEntryUpdateWithWhereUniqueWithoutUserInput | ContestEntryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ContestEntryUpdateManyWithWhereWithoutUserInput | ContestEntryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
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

  export type UserCreateNestedOneWithoutTeamsInput = {
    create?: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeamsInput
    connect?: UserWhereUniqueInput
  }

  export type TeamTokenCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput> | TeamTokenCreateWithoutTeamInput[] | TeamTokenUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTeamInput | TeamTokenCreateOrConnectWithoutTeamInput[]
    createMany?: TeamTokenCreateManyTeamInputEnvelope
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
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

  export type TeamTokenUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput> | TeamTokenCreateWithoutTeamInput[] | TeamTokenUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTeamInput | TeamTokenCreateOrConnectWithoutTeamInput[]
    createMany?: TeamTokenCreateManyTeamInputEnvelope
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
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

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutTeamsNestedInput = {
    create?: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
    connectOrCreate?: UserCreateOrConnectWithoutTeamsInput
    upsert?: UserUpsertWithoutTeamsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutTeamsInput, UserUpdateWithoutTeamsInput>, UserUncheckedUpdateWithoutTeamsInput>
  }

  export type TeamTokenUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput> | TeamTokenCreateWithoutTeamInput[] | TeamTokenUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTeamInput | TeamTokenCreateOrConnectWithoutTeamInput[]
    upsert?: TeamTokenUpsertWithWhereUniqueWithoutTeamInput | TeamTokenUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamTokenCreateManyTeamInputEnvelope
    set?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    disconnect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    delete?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    update?: TeamTokenUpdateWithWhereUniqueWithoutTeamInput | TeamTokenUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamTokenUpdateManyWithWhereWithoutTeamInput | TeamTokenUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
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

  export type TeamTokenUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput> | TeamTokenCreateWithoutTeamInput[] | TeamTokenUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTeamInput | TeamTokenCreateOrConnectWithoutTeamInput[]
    upsert?: TeamTokenUpsertWithWhereUniqueWithoutTeamInput | TeamTokenUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: TeamTokenCreateManyTeamInputEnvelope
    set?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    disconnect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    delete?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    update?: TeamTokenUpdateWithWhereUniqueWithoutTeamInput | TeamTokenUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: TeamTokenUpdateManyWithWhereWithoutTeamInput | TeamTokenUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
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

  export type TeamTokenCreateNestedManyWithoutTokenInput = {
    create?: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput> | TeamTokenCreateWithoutTokenInput[] | TeamTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTokenInput | TeamTokenCreateOrConnectWithoutTokenInput[]
    createMany?: TeamTokenCreateManyTokenInputEnvelope
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
  }

  export type TokenMarketDataCreateNestedManyWithoutTokenInput = {
    create?: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput> | TokenMarketDataCreateWithoutTokenInput[] | TokenMarketDataUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenMarketDataCreateOrConnectWithoutTokenInput | TokenMarketDataCreateOrConnectWithoutTokenInput[]
    createMany?: TokenMarketDataCreateManyTokenInputEnvelope
    connect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
  }

  export type ContestTokenCreateNestedManyWithoutTokenInput = {
    create?: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput> | ContestTokenCreateWithoutTokenInput[] | ContestTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutTokenInput | ContestTokenCreateOrConnectWithoutTokenInput[]
    createMany?: ContestTokenCreateManyTokenInputEnvelope
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
  }

  export type TokenScoreCreateNestedManyWithoutTokenInput = {
    create?: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput> | TokenScoreCreateWithoutTokenInput[] | TokenScoreUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutTokenInput | TokenScoreCreateOrConnectWithoutTokenInput[]
    createMany?: TokenScoreCreateManyTokenInputEnvelope
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
  }

  export type TeamTokenUncheckedCreateNestedManyWithoutTokenInput = {
    create?: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput> | TeamTokenCreateWithoutTokenInput[] | TeamTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTokenInput | TeamTokenCreateOrConnectWithoutTokenInput[]
    createMany?: TeamTokenCreateManyTokenInputEnvelope
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
  }

  export type TokenMarketDataUncheckedCreateNestedManyWithoutTokenInput = {
    create?: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput> | TokenMarketDataCreateWithoutTokenInput[] | TokenMarketDataUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenMarketDataCreateOrConnectWithoutTokenInput | TokenMarketDataCreateOrConnectWithoutTokenInput[]
    createMany?: TokenMarketDataCreateManyTokenInputEnvelope
    connect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
  }

  export type ContestTokenUncheckedCreateNestedManyWithoutTokenInput = {
    create?: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput> | ContestTokenCreateWithoutTokenInput[] | ContestTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutTokenInput | ContestTokenCreateOrConnectWithoutTokenInput[]
    createMany?: ContestTokenCreateManyTokenInputEnvelope
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
  }

  export type TokenScoreUncheckedCreateNestedManyWithoutTokenInput = {
    create?: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput> | TokenScoreCreateWithoutTokenInput[] | TokenScoreUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutTokenInput | TokenScoreCreateOrConnectWithoutTokenInput[]
    createMany?: TokenScoreCreateManyTokenInputEnvelope
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
  }

  export type TeamTokenUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput> | TeamTokenCreateWithoutTokenInput[] | TeamTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTokenInput | TeamTokenCreateOrConnectWithoutTokenInput[]
    upsert?: TeamTokenUpsertWithWhereUniqueWithoutTokenInput | TeamTokenUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TeamTokenCreateManyTokenInputEnvelope
    set?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    disconnect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    delete?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    update?: TeamTokenUpdateWithWhereUniqueWithoutTokenInput | TeamTokenUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TeamTokenUpdateManyWithWhereWithoutTokenInput | TeamTokenUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
  }

  export type TokenMarketDataUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput> | TokenMarketDataCreateWithoutTokenInput[] | TokenMarketDataUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenMarketDataCreateOrConnectWithoutTokenInput | TokenMarketDataCreateOrConnectWithoutTokenInput[]
    upsert?: TokenMarketDataUpsertWithWhereUniqueWithoutTokenInput | TokenMarketDataUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TokenMarketDataCreateManyTokenInputEnvelope
    set?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    disconnect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    delete?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    connect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    update?: TokenMarketDataUpdateWithWhereUniqueWithoutTokenInput | TokenMarketDataUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TokenMarketDataUpdateManyWithWhereWithoutTokenInput | TokenMarketDataUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TokenMarketDataScalarWhereInput | TokenMarketDataScalarWhereInput[]
  }

  export type ContestTokenUpdateManyWithoutTokenNestedInput = {
    create?: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput> | ContestTokenCreateWithoutTokenInput[] | ContestTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutTokenInput | ContestTokenCreateOrConnectWithoutTokenInput[]
    upsert?: ContestTokenUpsertWithWhereUniqueWithoutTokenInput | ContestTokenUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: ContestTokenCreateManyTokenInputEnvelope
    set?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    disconnect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    delete?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    update?: ContestTokenUpdateWithWhereUniqueWithoutTokenInput | ContestTokenUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: ContestTokenUpdateManyWithWhereWithoutTokenInput | ContestTokenUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
  }

  export type TokenScoreUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput> | TokenScoreCreateWithoutTokenInput[] | TokenScoreUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutTokenInput | TokenScoreCreateOrConnectWithoutTokenInput[]
    upsert?: TokenScoreUpsertWithWhereUniqueWithoutTokenInput | TokenScoreUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TokenScoreCreateManyTokenInputEnvelope
    set?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    disconnect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    delete?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    update?: TokenScoreUpdateWithWhereUniqueWithoutTokenInput | TokenScoreUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TokenScoreUpdateManyWithWhereWithoutTokenInput | TokenScoreUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
  }

  export type TeamTokenUncheckedUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput> | TeamTokenCreateWithoutTokenInput[] | TeamTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TeamTokenCreateOrConnectWithoutTokenInput | TeamTokenCreateOrConnectWithoutTokenInput[]
    upsert?: TeamTokenUpsertWithWhereUniqueWithoutTokenInput | TeamTokenUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TeamTokenCreateManyTokenInputEnvelope
    set?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    disconnect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    delete?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    connect?: TeamTokenWhereUniqueInput | TeamTokenWhereUniqueInput[]
    update?: TeamTokenUpdateWithWhereUniqueWithoutTokenInput | TeamTokenUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TeamTokenUpdateManyWithWhereWithoutTokenInput | TeamTokenUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
  }

  export type TokenMarketDataUncheckedUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput> | TokenMarketDataCreateWithoutTokenInput[] | TokenMarketDataUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenMarketDataCreateOrConnectWithoutTokenInput | TokenMarketDataCreateOrConnectWithoutTokenInput[]
    upsert?: TokenMarketDataUpsertWithWhereUniqueWithoutTokenInput | TokenMarketDataUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TokenMarketDataCreateManyTokenInputEnvelope
    set?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    disconnect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    delete?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    connect?: TokenMarketDataWhereUniqueInput | TokenMarketDataWhereUniqueInput[]
    update?: TokenMarketDataUpdateWithWhereUniqueWithoutTokenInput | TokenMarketDataUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TokenMarketDataUpdateManyWithWhereWithoutTokenInput | TokenMarketDataUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TokenMarketDataScalarWhereInput | TokenMarketDataScalarWhereInput[]
  }

  export type ContestTokenUncheckedUpdateManyWithoutTokenNestedInput = {
    create?: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput> | ContestTokenCreateWithoutTokenInput[] | ContestTokenUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: ContestTokenCreateOrConnectWithoutTokenInput | ContestTokenCreateOrConnectWithoutTokenInput[]
    upsert?: ContestTokenUpsertWithWhereUniqueWithoutTokenInput | ContestTokenUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: ContestTokenCreateManyTokenInputEnvelope
    set?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    disconnect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    delete?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    connect?: ContestTokenWhereUniqueInput | ContestTokenWhereUniqueInput[]
    update?: ContestTokenUpdateWithWhereUniqueWithoutTokenInput | ContestTokenUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: ContestTokenUpdateManyWithWhereWithoutTokenInput | ContestTokenUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
  }

  export type TokenScoreUncheckedUpdateManyWithoutTokenNestedInput = {
    create?: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput> | TokenScoreCreateWithoutTokenInput[] | TokenScoreUncheckedCreateWithoutTokenInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutTokenInput | TokenScoreCreateOrConnectWithoutTokenInput[]
    upsert?: TokenScoreUpsertWithWhereUniqueWithoutTokenInput | TokenScoreUpsertWithWhereUniqueWithoutTokenInput[]
    createMany?: TokenScoreCreateManyTokenInputEnvelope
    set?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    disconnect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    delete?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    update?: TokenScoreUpdateWithWhereUniqueWithoutTokenInput | TokenScoreUpdateWithWhereUniqueWithoutTokenInput[]
    updateMany?: TokenScoreUpdateManyWithWhereWithoutTokenInput | TokenScoreUpdateManyWithWhereWithoutTokenInput[]
    deleteMany?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
  }

  export type TokenCreateNestedOneWithoutTokenMarketDataInput = {
    create?: XOR<TokenCreateWithoutTokenMarketDataInput, TokenUncheckedCreateWithoutTokenMarketDataInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTokenMarketDataInput
    connect?: TokenWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TokenUpdateOneRequiredWithoutTokenMarketDataNestedInput = {
    create?: XOR<TokenCreateWithoutTokenMarketDataInput, TokenUncheckedCreateWithoutTokenMarketDataInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTokenMarketDataInput
    upsert?: TokenUpsertWithoutTokenMarketDataInput
    connect?: TokenWhereUniqueInput
    update?: XOR<XOR<TokenUpdateToOneWithWhereWithoutTokenMarketDataInput, TokenUpdateWithoutTokenMarketDataInput>, TokenUncheckedUpdateWithoutTokenMarketDataInput>
  }

  export type TeamCreateNestedOneWithoutTeamTokensInput = {
    create?: XOR<TeamCreateWithoutTeamTokensInput, TeamUncheckedCreateWithoutTeamTokensInput>
    connectOrCreate?: TeamCreateOrConnectWithoutTeamTokensInput
    connect?: TeamWhereUniqueInput
  }

  export type TokenCreateNestedOneWithoutTeamTokensInput = {
    create?: XOR<TokenCreateWithoutTeamTokensInput, TokenUncheckedCreateWithoutTeamTokensInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTeamTokensInput
    connect?: TokenWhereUniqueInput
  }

  export type TeamUpdateOneRequiredWithoutTeamTokensNestedInput = {
    create?: XOR<TeamCreateWithoutTeamTokensInput, TeamUncheckedCreateWithoutTeamTokensInput>
    connectOrCreate?: TeamCreateOrConnectWithoutTeamTokensInput
    upsert?: TeamUpsertWithoutTeamTokensInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutTeamTokensInput, TeamUpdateWithoutTeamTokensInput>, TeamUncheckedUpdateWithoutTeamTokensInput>
  }

  export type TokenUpdateOneRequiredWithoutTeamTokensNestedInput = {
    create?: XOR<TokenCreateWithoutTeamTokensInput, TokenUncheckedCreateWithoutTeamTokensInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTeamTokensInput
    upsert?: TokenUpsertWithoutTeamTokensInput
    connect?: TokenWhereUniqueInput
    update?: XOR<XOR<TokenUpdateToOneWithWhereWithoutTeamTokensInput, TokenUpdateWithoutTeamTokensInput>, TokenUncheckedUpdateWithoutTeamTokensInput>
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

  export type TokenScoreCreateNestedManyWithoutContestInput = {
    create?: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput> | TokenScoreCreateWithoutContestInput[] | TokenScoreUncheckedCreateWithoutContestInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutContestInput | TokenScoreCreateOrConnectWithoutContestInput[]
    createMany?: TokenScoreCreateManyContestInputEnvelope
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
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

  export type TokenScoreUncheckedCreateNestedManyWithoutContestInput = {
    create?: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput> | TokenScoreCreateWithoutContestInput[] | TokenScoreUncheckedCreateWithoutContestInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutContestInput | TokenScoreCreateOrConnectWithoutContestInput[]
    createMany?: TokenScoreCreateManyContestInputEnvelope
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
  }

  export type EnumContestFormatFieldUpdateOperationsInput = {
    set?: $Enums.ContestFormat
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

  export type TokenScoreUpdateManyWithoutContestNestedInput = {
    create?: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput> | TokenScoreCreateWithoutContestInput[] | TokenScoreUncheckedCreateWithoutContestInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutContestInput | TokenScoreCreateOrConnectWithoutContestInput[]
    upsert?: TokenScoreUpsertWithWhereUniqueWithoutContestInput | TokenScoreUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: TokenScoreCreateManyContestInputEnvelope
    set?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    disconnect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    delete?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    update?: TokenScoreUpdateWithWhereUniqueWithoutContestInput | TokenScoreUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: TokenScoreUpdateManyWithWhereWithoutContestInput | TokenScoreUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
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

  export type TokenScoreUncheckedUpdateManyWithoutContestNestedInput = {
    create?: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput> | TokenScoreCreateWithoutContestInput[] | TokenScoreUncheckedCreateWithoutContestInput[]
    connectOrCreate?: TokenScoreCreateOrConnectWithoutContestInput | TokenScoreCreateOrConnectWithoutContestInput[]
    upsert?: TokenScoreUpsertWithWhereUniqueWithoutContestInput | TokenScoreUpsertWithWhereUniqueWithoutContestInput[]
    createMany?: TokenScoreCreateManyContestInputEnvelope
    set?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    disconnect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    delete?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    connect?: TokenScoreWhereUniqueInput | TokenScoreWhereUniqueInput[]
    update?: TokenScoreUpdateWithWhereUniqueWithoutContestInput | TokenScoreUpdateWithWhereUniqueWithoutContestInput[]
    updateMany?: TokenScoreUpdateManyWithWhereWithoutContestInput | TokenScoreUpdateManyWithWhereWithoutContestInput[]
    deleteMany?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
  }

  export type TokenCreateNestedOneWithoutContestTokensInput = {
    create?: XOR<TokenCreateWithoutContestTokensInput, TokenUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: TokenCreateOrConnectWithoutContestTokensInput
    connect?: TokenWhereUniqueInput
  }

  export type ContestCreateNestedOneWithoutContestTokensInput = {
    create?: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestTokensInput
    connect?: ContestWhereUniqueInput
  }

  export type TokenUpdateOneRequiredWithoutContestTokensNestedInput = {
    create?: XOR<TokenCreateWithoutContestTokensInput, TokenUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: TokenCreateOrConnectWithoutContestTokensInput
    upsert?: TokenUpsertWithoutContestTokensInput
    connect?: TokenWhereUniqueInput
    update?: XOR<XOR<TokenUpdateToOneWithWhereWithoutContestTokensInput, TokenUpdateWithoutContestTokensInput>, TokenUncheckedUpdateWithoutContestTokensInput>
  }

  export type ContestUpdateOneRequiredWithoutContestTokensNestedInput = {
    create?: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
    connectOrCreate?: ContestCreateOrConnectWithoutContestTokensInput
    upsert?: ContestUpsertWithoutContestTokensInput
    connect?: ContestWhereUniqueInput
    update?: XOR<XOR<ContestUpdateToOneWithWhereWithoutContestTokensInput, ContestUpdateWithoutContestTokensInput>, ContestUncheckedUpdateWithoutContestTokensInput>
  }

  export type UserCreateNestedOneWithoutContestEntriesInput = {
    create?: XOR<UserCreateWithoutContestEntriesInput, UserUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutContestEntriesInput
    connect?: UserWhereUniqueInput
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

  export type UserUpdateOneRequiredWithoutContestEntriesNestedInput = {
    create?: XOR<UserCreateWithoutContestEntriesInput, UserUncheckedCreateWithoutContestEntriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutContestEntriesInput
    upsert?: UserUpsertWithoutContestEntriesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutContestEntriesInput, UserUpdateWithoutContestEntriesInput>, UserUncheckedUpdateWithoutContestEntriesInput>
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

  export type TokenCreateNestedOneWithoutTokenScoresInput = {
    create?: XOR<TokenCreateWithoutTokenScoresInput, TokenUncheckedCreateWithoutTokenScoresInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTokenScoresInput
    connect?: TokenWhereUniqueInput
  }

  export type ContestCreateNestedOneWithoutTokenScoresInput = {
    create?: XOR<ContestCreateWithoutTokenScoresInput, ContestUncheckedCreateWithoutTokenScoresInput>
    connectOrCreate?: ContestCreateOrConnectWithoutTokenScoresInput
    connect?: ContestWhereUniqueInput
  }

  export type TokenUpdateOneRequiredWithoutTokenScoresNestedInput = {
    create?: XOR<TokenCreateWithoutTokenScoresInput, TokenUncheckedCreateWithoutTokenScoresInput>
    connectOrCreate?: TokenCreateOrConnectWithoutTokenScoresInput
    upsert?: TokenUpsertWithoutTokenScoresInput
    connect?: TokenWhereUniqueInput
    update?: XOR<XOR<TokenUpdateToOneWithWhereWithoutTokenScoresInput, TokenUpdateWithoutTokenScoresInput>, TokenUncheckedUpdateWithoutTokenScoresInput>
  }

  export type ContestUpdateOneRequiredWithoutTokenScoresNestedInput = {
    create?: XOR<ContestCreateWithoutTokenScoresInput, ContestUncheckedCreateWithoutTokenScoresInput>
    connectOrCreate?: ContestCreateOrConnectWithoutTokenScoresInput
    upsert?: ContestUpsertWithoutTokenScoresInput
    connect?: ContestWhereUniqueInput
    update?: XOR<XOR<ContestUpdateToOneWithWhereWithoutTokenScoresInput, ContestUpdateWithoutTokenScoresInput>, ContestUncheckedUpdateWithoutTokenScoresInput>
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

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type EnumTransactionStatusFieldUpdateOperationsInput = {
    set?: $Enums.TransactionStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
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

  export type NestedEnumContestFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestFormat | EnumContestFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestFormat[] | ListEnumContestFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumContestFormatFilter<$PrismaModel> | $Enums.ContestFormat
  }

  export type NestedEnumContestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusFilter<$PrismaModel> | $Enums.ContestStatus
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

  export type NestedEnumContestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContestStatus | EnumContestStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ContestStatus[] | ListEnumContestStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumContestStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContestStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumContestStatusFilter<$PrismaModel>
    _max?: NestedEnumContestStatusFilter<$PrismaModel>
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

  export type NestedEnumTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusFilter<$PrismaModel> | $Enums.TransactionStatus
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

  export type NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionStatus | EnumTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionStatus[] | ListEnumTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.TransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumTransactionStatusFilter<$PrismaModel>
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

  export type TeamCreateWithoutUserInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenCreateNestedManyWithoutTeamInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTeamInput
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutUserInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutUserInput, TeamUncheckedCreateWithoutUserInput>
  }

  export type TeamCreateManyUserInputEnvelope = {
    data: TeamCreateManyUserInput | TeamCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ContestEntryCreateWithoutUserInput = {
    id?: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    team: TeamCreateNestedOneWithoutContestEntriesInput
    contest: ContestCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateWithoutUserInput = {
    id?: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryCreateOrConnectWithoutUserInput = {
    where: ContestEntryWhereUniqueInput
    create: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput>
  }

  export type ContestEntryCreateManyUserInputEnvelope = {
    data: ContestEntryCreateManyUserInput | ContestEntryCreateManyUserInput[]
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
    teamSize?: IntFilter<"Team"> | number
    createdAt?: DateTimeFilter<"Team"> | Date | string
    updatedAt?: DateTimeFilter<"Team"> | Date | string
  }

  export type ContestEntryUpsertWithWhereUniqueWithoutUserInput = {
    where: ContestEntryWhereUniqueInput
    update: XOR<ContestEntryUpdateWithoutUserInput, ContestEntryUncheckedUpdateWithoutUserInput>
    create: XOR<ContestEntryCreateWithoutUserInput, ContestEntryUncheckedCreateWithoutUserInput>
  }

  export type ContestEntryUpdateWithWhereUniqueWithoutUserInput = {
    where: ContestEntryWhereUniqueInput
    data: XOR<ContestEntryUpdateWithoutUserInput, ContestEntryUncheckedUpdateWithoutUserInput>
  }

  export type ContestEntryUpdateManyWithWhereWithoutUserInput = {
    where: ContestEntryScalarWhereInput
    data: XOR<ContestEntryUpdateManyMutationInput, ContestEntryUncheckedUpdateManyWithoutUserInput>
  }

  export type ContestEntryScalarWhereInput = {
    AND?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
    OR?: ContestEntryScalarWhereInput[]
    NOT?: ContestEntryScalarWhereInput | ContestEntryScalarWhereInput[]
    id?: StringFilter<"ContestEntry"> | string
    userId?: StringFilter<"ContestEntry"> | string
    teamId?: StringFilter<"ContestEntry"> | string
    contestId?: StringFilter<"ContestEntry"> | string
    totalPoints?: IntFilter<"ContestEntry"> | number
    joinedAt?: DateTimeFilter<"ContestEntry"> | Date | string
    createdAt?: DateTimeFilter<"ContestEntry"> | Date | string
    updatedAt?: DateTimeFilter<"ContestEntry"> | Date | string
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

  export type UserCreateWithoutTeamsInput = {
    id?: string
    privyId: string
    walletAddress: string
    userName?: string | null
    email?: string | null
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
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
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutTeamsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTeamsInput, UserUncheckedCreateWithoutTeamsInput>
  }

  export type TeamTokenCreateWithoutTeamInput = {
    id?: string
    token: TokenCreateNestedOneWithoutTeamTokensInput
  }

  export type TeamTokenUncheckedCreateWithoutTeamInput = {
    id?: string
    tokenId: string
  }

  export type TeamTokenCreateOrConnectWithoutTeamInput = {
    where: TeamTokenWhereUniqueInput
    create: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput>
  }

  export type TeamTokenCreateManyTeamInputEnvelope = {
    data: TeamTokenCreateManyTeamInput | TeamTokenCreateManyTeamInput[]
    skipDuplicates?: boolean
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
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutContestEntriesInput
    contest: ContestCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateWithoutTeamInput = {
    id?: string
    userId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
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
    contestEntries?: ContestEntryUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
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
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TeamTokenUpsertWithWhereUniqueWithoutTeamInput = {
    where: TeamTokenWhereUniqueInput
    update: XOR<TeamTokenUpdateWithoutTeamInput, TeamTokenUncheckedUpdateWithoutTeamInput>
    create: XOR<TeamTokenCreateWithoutTeamInput, TeamTokenUncheckedCreateWithoutTeamInput>
  }

  export type TeamTokenUpdateWithWhereUniqueWithoutTeamInput = {
    where: TeamTokenWhereUniqueInput
    data: XOR<TeamTokenUpdateWithoutTeamInput, TeamTokenUncheckedUpdateWithoutTeamInput>
  }

  export type TeamTokenUpdateManyWithWhereWithoutTeamInput = {
    where: TeamTokenScalarWhereInput
    data: XOR<TeamTokenUpdateManyMutationInput, TeamTokenUncheckedUpdateManyWithoutTeamInput>
  }

  export type TeamTokenScalarWhereInput = {
    AND?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
    OR?: TeamTokenScalarWhereInput[]
    NOT?: TeamTokenScalarWhereInput | TeamTokenScalarWhereInput[]
    id?: StringFilter<"TeamToken"> | string
    teamId?: StringFilter<"TeamToken"> | string
    tokenId?: StringFilter<"TeamToken"> | string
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

  export type TeamTokenCreateWithoutTokenInput = {
    id?: string
    team: TeamCreateNestedOneWithoutTeamTokensInput
  }

  export type TeamTokenUncheckedCreateWithoutTokenInput = {
    id?: string
    teamId: string
  }

  export type TeamTokenCreateOrConnectWithoutTokenInput = {
    where: TeamTokenWhereUniqueInput
    create: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput>
  }

  export type TeamTokenCreateManyTokenInputEnvelope = {
    data: TeamTokenCreateManyTokenInput | TeamTokenCreateManyTokenInput[]
    skipDuplicates?: boolean
  }

  export type TokenMarketDataCreateWithoutTokenInput = {
    id?: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
  }

  export type TokenMarketDataUncheckedCreateWithoutTokenInput = {
    id?: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
  }

  export type TokenMarketDataCreateOrConnectWithoutTokenInput = {
    where: TokenMarketDataWhereUniqueInput
    create: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput>
  }

  export type TokenMarketDataCreateManyTokenInputEnvelope = {
    data: TokenMarketDataCreateManyTokenInput | TokenMarketDataCreateManyTokenInput[]
    skipDuplicates?: boolean
  }

  export type ContestTokenCreateWithoutTokenInput = {
    id?: string
    contest: ContestCreateNestedOneWithoutContestTokensInput
  }

  export type ContestTokenUncheckedCreateWithoutTokenInput = {
    id?: string
    contestId: string
  }

  export type ContestTokenCreateOrConnectWithoutTokenInput = {
    where: ContestTokenWhereUniqueInput
    create: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput>
  }

  export type ContestTokenCreateManyTokenInputEnvelope = {
    data: ContestTokenCreateManyTokenInput | ContestTokenCreateManyTokenInput[]
    skipDuplicates?: boolean
  }

  export type TokenScoreCreateWithoutTokenInput = {
    id?: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    contest: ContestCreateNestedOneWithoutTokenScoresInput
  }

  export type TokenScoreUncheckedCreateWithoutTokenInput = {
    id?: string
    contestId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenScoreCreateOrConnectWithoutTokenInput = {
    where: TokenScoreWhereUniqueInput
    create: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput>
  }

  export type TokenScoreCreateManyTokenInputEnvelope = {
    data: TokenScoreCreateManyTokenInput | TokenScoreCreateManyTokenInput[]
    skipDuplicates?: boolean
  }

  export type TeamTokenUpsertWithWhereUniqueWithoutTokenInput = {
    where: TeamTokenWhereUniqueInput
    update: XOR<TeamTokenUpdateWithoutTokenInput, TeamTokenUncheckedUpdateWithoutTokenInput>
    create: XOR<TeamTokenCreateWithoutTokenInput, TeamTokenUncheckedCreateWithoutTokenInput>
  }

  export type TeamTokenUpdateWithWhereUniqueWithoutTokenInput = {
    where: TeamTokenWhereUniqueInput
    data: XOR<TeamTokenUpdateWithoutTokenInput, TeamTokenUncheckedUpdateWithoutTokenInput>
  }

  export type TeamTokenUpdateManyWithWhereWithoutTokenInput = {
    where: TeamTokenScalarWhereInput
    data: XOR<TeamTokenUpdateManyMutationInput, TeamTokenUncheckedUpdateManyWithoutTokenInput>
  }

  export type TokenMarketDataUpsertWithWhereUniqueWithoutTokenInput = {
    where: TokenMarketDataWhereUniqueInput
    update: XOR<TokenMarketDataUpdateWithoutTokenInput, TokenMarketDataUncheckedUpdateWithoutTokenInput>
    create: XOR<TokenMarketDataCreateWithoutTokenInput, TokenMarketDataUncheckedCreateWithoutTokenInput>
  }

  export type TokenMarketDataUpdateWithWhereUniqueWithoutTokenInput = {
    where: TokenMarketDataWhereUniqueInput
    data: XOR<TokenMarketDataUpdateWithoutTokenInput, TokenMarketDataUncheckedUpdateWithoutTokenInput>
  }

  export type TokenMarketDataUpdateManyWithWhereWithoutTokenInput = {
    where: TokenMarketDataScalarWhereInput
    data: XOR<TokenMarketDataUpdateManyMutationInput, TokenMarketDataUncheckedUpdateManyWithoutTokenInput>
  }

  export type TokenMarketDataScalarWhereInput = {
    AND?: TokenMarketDataScalarWhereInput | TokenMarketDataScalarWhereInput[]
    OR?: TokenMarketDataScalarWhereInput[]
    NOT?: TokenMarketDataScalarWhereInput | TokenMarketDataScalarWhereInput[]
    id?: StringFilter<"TokenMarketData"> | string
    tokenId?: StringFilter<"TokenMarketData"> | string
    currentPrice?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    ath?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    atl?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    totalVolume?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    high24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    low24h?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCap?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: IntNullableFilter<"TokenMarketData"> | number | null
    totalSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    maxSupply?: DecimalNullableFilter<"TokenMarketData"> | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFilter<"TokenMarketData"> | Date | string
  }

  export type ContestTokenUpsertWithWhereUniqueWithoutTokenInput = {
    where: ContestTokenWhereUniqueInput
    update: XOR<ContestTokenUpdateWithoutTokenInput, ContestTokenUncheckedUpdateWithoutTokenInput>
    create: XOR<ContestTokenCreateWithoutTokenInput, ContestTokenUncheckedCreateWithoutTokenInput>
  }

  export type ContestTokenUpdateWithWhereUniqueWithoutTokenInput = {
    where: ContestTokenWhereUniqueInput
    data: XOR<ContestTokenUpdateWithoutTokenInput, ContestTokenUncheckedUpdateWithoutTokenInput>
  }

  export type ContestTokenUpdateManyWithWhereWithoutTokenInput = {
    where: ContestTokenScalarWhereInput
    data: XOR<ContestTokenUpdateManyMutationInput, ContestTokenUncheckedUpdateManyWithoutTokenInput>
  }

  export type ContestTokenScalarWhereInput = {
    AND?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
    OR?: ContestTokenScalarWhereInput[]
    NOT?: ContestTokenScalarWhereInput | ContestTokenScalarWhereInput[]
    id?: StringFilter<"ContestToken"> | string
    tokenId?: StringFilter<"ContestToken"> | string
    contestId?: StringFilter<"ContestToken"> | string
  }

  export type TokenScoreUpsertWithWhereUniqueWithoutTokenInput = {
    where: TokenScoreWhereUniqueInput
    update: XOR<TokenScoreUpdateWithoutTokenInput, TokenScoreUncheckedUpdateWithoutTokenInput>
    create: XOR<TokenScoreCreateWithoutTokenInput, TokenScoreUncheckedCreateWithoutTokenInput>
  }

  export type TokenScoreUpdateWithWhereUniqueWithoutTokenInput = {
    where: TokenScoreWhereUniqueInput
    data: XOR<TokenScoreUpdateWithoutTokenInput, TokenScoreUncheckedUpdateWithoutTokenInput>
  }

  export type TokenScoreUpdateManyWithWhereWithoutTokenInput = {
    where: TokenScoreScalarWhereInput
    data: XOR<TokenScoreUpdateManyMutationInput, TokenScoreUncheckedUpdateManyWithoutTokenInput>
  }

  export type TokenScoreScalarWhereInput = {
    AND?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
    OR?: TokenScoreScalarWhereInput[]
    NOT?: TokenScoreScalarWhereInput | TokenScoreScalarWhereInput[]
    id?: StringFilter<"TokenScore"> | string
    tokenId?: StringFilter<"TokenScore"> | string
    contestId?: StringFilter<"TokenScore"> | string
    points?: IntFilter<"TokenScore"> | number
    createdAt?: DateTimeFilter<"TokenScore"> | Date | string
    updatedAt?: DateTimeFilter<"TokenScore"> | Date | string
  }

  export type TokenCreateWithoutTokenMarketDataInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreCreateNestedManyWithoutTokenInput
  }

  export type TokenUncheckedCreateWithoutTokenMarketDataInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutTokenInput
  }

  export type TokenCreateOrConnectWithoutTokenMarketDataInput = {
    where: TokenWhereUniqueInput
    create: XOR<TokenCreateWithoutTokenMarketDataInput, TokenUncheckedCreateWithoutTokenMarketDataInput>
  }

  export type TokenUpsertWithoutTokenMarketDataInput = {
    update: XOR<TokenUpdateWithoutTokenMarketDataInput, TokenUncheckedUpdateWithoutTokenMarketDataInput>
    create: XOR<TokenCreateWithoutTokenMarketDataInput, TokenUncheckedCreateWithoutTokenMarketDataInput>
    where?: TokenWhereInput
  }

  export type TokenUpdateToOneWithWhereWithoutTokenMarketDataInput = {
    where?: TokenWhereInput
    data: XOR<TokenUpdateWithoutTokenMarketDataInput, TokenUncheckedUpdateWithoutTokenMarketDataInput>
  }

  export type TokenUpdateWithoutTokenMarketDataInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutTokenNestedInput
  }

  export type TokenUncheckedUpdateWithoutTokenMarketDataInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutTokenNestedInput
  }

  export type TeamCreateWithoutTeamTokensInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutTeamTokensInput = {
    id?: string
    name: string
    userId: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutTeamTokensInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutTeamTokensInput, TeamUncheckedCreateWithoutTeamTokensInput>
  }

  export type TokenCreateWithoutTeamTokensInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    tokenMarketData?: TokenMarketDataCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreCreateNestedManyWithoutTokenInput
  }

  export type TokenUncheckedCreateWithoutTeamTokensInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    tokenMarketData?: TokenMarketDataUncheckedCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutTokenInput
  }

  export type TokenCreateOrConnectWithoutTeamTokensInput = {
    where: TokenWhereUniqueInput
    create: XOR<TokenCreateWithoutTeamTokensInput, TokenUncheckedCreateWithoutTeamTokensInput>
  }

  export type TeamUpsertWithoutTeamTokensInput = {
    update: XOR<TeamUpdateWithoutTeamTokensInput, TeamUncheckedUpdateWithoutTeamTokensInput>
    create: XOR<TeamCreateWithoutTeamTokensInput, TeamUncheckedCreateWithoutTeamTokensInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutTeamTokensInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutTeamTokensInput, TeamUncheckedUpdateWithoutTeamTokensInput>
  }

  export type TeamUpdateWithoutTeamTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutTeamTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TokenUpsertWithoutTeamTokensInput = {
    update: XOR<TokenUpdateWithoutTeamTokensInput, TokenUncheckedUpdateWithoutTeamTokensInput>
    create: XOR<TokenCreateWithoutTeamTokensInput, TokenUncheckedCreateWithoutTeamTokensInput>
    where?: TokenWhereInput
  }

  export type TokenUpdateToOneWithWhereWithoutTeamTokensInput = {
    where?: TokenWhereInput
    data: XOR<TokenUpdateWithoutTeamTokensInput, TokenUncheckedUpdateWithoutTeamTokensInput>
  }

  export type TokenUpdateWithoutTeamTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tokenMarketData?: TokenMarketDataUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutTokenNestedInput
  }

  export type TokenUncheckedUpdateWithoutTeamTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tokenMarketData?: TokenMarketDataUncheckedUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutTokenNestedInput
  }

  export type ContestTokenCreateWithoutContestInput = {
    id?: string
    token: TokenCreateNestedOneWithoutContestTokensInput
  }

  export type ContestTokenUncheckedCreateWithoutContestInput = {
    id?: string
    tokenId: string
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
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutContestEntriesInput
    team: TeamCreateNestedOneWithoutContestEntriesInput
  }

  export type ContestEntryUncheckedCreateWithoutContestInput = {
    id?: string
    userId: string
    teamId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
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

  export type TokenScoreCreateWithoutContestInput = {
    id?: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    token: TokenCreateNestedOneWithoutTokenScoresInput
  }

  export type TokenScoreUncheckedCreateWithoutContestInput = {
    id?: string
    tokenId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenScoreCreateOrConnectWithoutContestInput = {
    where: TokenScoreWhereUniqueInput
    create: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput>
  }

  export type TokenScoreCreateManyContestInputEnvelope = {
    data: TokenScoreCreateManyContestInput | TokenScoreCreateManyContestInput[]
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

  export type TokenScoreUpsertWithWhereUniqueWithoutContestInput = {
    where: TokenScoreWhereUniqueInput
    update: XOR<TokenScoreUpdateWithoutContestInput, TokenScoreUncheckedUpdateWithoutContestInput>
    create: XOR<TokenScoreCreateWithoutContestInput, TokenScoreUncheckedCreateWithoutContestInput>
  }

  export type TokenScoreUpdateWithWhereUniqueWithoutContestInput = {
    where: TokenScoreWhereUniqueInput
    data: XOR<TokenScoreUpdateWithoutContestInput, TokenScoreUncheckedUpdateWithoutContestInput>
  }

  export type TokenScoreUpdateManyWithWhereWithoutContestInput = {
    where: TokenScoreScalarWhereInput
    data: XOR<TokenScoreUpdateManyMutationInput, TokenScoreUncheckedUpdateManyWithoutContestInput>
  }

  export type TokenCreateWithoutContestTokensInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreCreateNestedManyWithoutTokenInput
  }

  export type TokenUncheckedCreateWithoutContestTokensInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataUncheckedCreateNestedManyWithoutTokenInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutTokenInput
  }

  export type TokenCreateOrConnectWithoutContestTokensInput = {
    where: TokenWhereUniqueInput
    create: XOR<TokenCreateWithoutContestTokensInput, TokenUncheckedCreateWithoutContestTokensInput>
  }

  export type ContestCreateWithoutContestTokensInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateWithoutContestTokensInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestCreateOrConnectWithoutContestTokensInput = {
    where: ContestWhereUniqueInput
    create: XOR<ContestCreateWithoutContestTokensInput, ContestUncheckedCreateWithoutContestTokensInput>
  }

  export type TokenUpsertWithoutContestTokensInput = {
    update: XOR<TokenUpdateWithoutContestTokensInput, TokenUncheckedUpdateWithoutContestTokensInput>
    create: XOR<TokenCreateWithoutContestTokensInput, TokenUncheckedCreateWithoutContestTokensInput>
    where?: TokenWhereInput
  }

  export type TokenUpdateToOneWithWhereWithoutContestTokensInput = {
    where?: TokenWhereInput
    data: XOR<TokenUpdateWithoutContestTokensInput, TokenUncheckedUpdateWithoutContestTokensInput>
  }

  export type TokenUpdateWithoutContestTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutTokenNestedInput
  }

  export type TokenUncheckedUpdateWithoutContestTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUncheckedUpdateManyWithoutTokenNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutTokenNestedInput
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
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestEntries?: ContestEntryUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateWithoutContestTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutContestNestedInput
  }

  export type UserCreateWithoutContestEntriesInput = {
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
  }

  export type UserUncheckedCreateWithoutContestEntriesInput = {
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
  }

  export type UserCreateOrConnectWithoutContestEntriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutContestEntriesInput, UserUncheckedCreateWithoutContestEntriesInput>
  }

  export type TeamCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    teamTokens?: TeamTokenCreateNestedManyWithoutTeamInput
    transaction?: TransactionCreateNestedOneWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    userId: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTeamInput
    transaction?: TransactionUncheckedCreateNestedOneWithoutTeamInput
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
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateWithoutContestEntriesInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutContestInput
    tokenScores?: TokenScoreUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestCreateOrConnectWithoutContestEntriesInput = {
    where: ContestWhereUniqueInput
    create: XOR<ContestCreateWithoutContestEntriesInput, ContestUncheckedCreateWithoutContestEntriesInput>
  }

  export type UserUpsertWithoutContestEntriesInput = {
    update: XOR<UserUpdateWithoutContestEntriesInput, UserUncheckedUpdateWithoutContestEntriesInput>
    create: XOR<UserCreateWithoutContestEntriesInput, UserUncheckedCreateWithoutContestEntriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutContestEntriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutContestEntriesInput, UserUncheckedUpdateWithoutContestEntriesInput>
  }

  export type UserUpdateWithoutContestEntriesInput = {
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
  }

  export type UserUncheckedUpdateWithoutContestEntriesInput = {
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
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    teamTokens?: TeamTokenUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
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
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateWithoutContestEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutContestNestedInput
    tokenScores?: TokenScoreUncheckedUpdateManyWithoutContestNestedInput
  }

  export type TokenCreateWithoutTokenScoresInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenCreateNestedManyWithoutTokenInput
  }

  export type TokenUncheckedCreateWithoutTokenScoresInput = {
    id?: string
    coinGeckoId: string
    name: string
    symbol: string
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTokenInput
    tokenMarketData?: TokenMarketDataUncheckedCreateNestedManyWithoutTokenInput
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutTokenInput
  }

  export type TokenCreateOrConnectWithoutTokenScoresInput = {
    where: TokenWhereUniqueInput
    create: XOR<TokenCreateWithoutTokenScoresInput, TokenUncheckedCreateWithoutTokenScoresInput>
  }

  export type ContestCreateWithoutTokenScoresInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryCreateNestedManyWithoutContestInput
  }

  export type ContestUncheckedCreateWithoutTokenScoresInput = {
    id?: string
    name: string
    onChainAddress: string
    format: $Enums.ContestFormat
    size: number
    startTime: Date | string
    endTime: Date | string
    status?: $Enums.ContestStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    contestTokens?: ContestTokenUncheckedCreateNestedManyWithoutContestInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutContestInput
  }

  export type ContestCreateOrConnectWithoutTokenScoresInput = {
    where: ContestWhereUniqueInput
    create: XOR<ContestCreateWithoutTokenScoresInput, ContestUncheckedCreateWithoutTokenScoresInput>
  }

  export type TokenUpsertWithoutTokenScoresInput = {
    update: XOR<TokenUpdateWithoutTokenScoresInput, TokenUncheckedUpdateWithoutTokenScoresInput>
    create: XOR<TokenCreateWithoutTokenScoresInput, TokenUncheckedCreateWithoutTokenScoresInput>
    where?: TokenWhereInput
  }

  export type TokenUpdateToOneWithWhereWithoutTokenScoresInput = {
    where?: TokenWhereInput
    data: XOR<TokenUpdateWithoutTokenScoresInput, TokenUncheckedUpdateWithoutTokenScoresInput>
  }

  export type TokenUpdateWithoutTokenScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUpdateManyWithoutTokenNestedInput
  }

  export type TokenUncheckedUpdateWithoutTokenScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    coinGeckoId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTokenNestedInput
    tokenMarketData?: TokenMarketDataUncheckedUpdateManyWithoutTokenNestedInput
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutTokenNestedInput
  }

  export type ContestUpsertWithoutTokenScoresInput = {
    update: XOR<ContestUpdateWithoutTokenScoresInput, ContestUncheckedUpdateWithoutTokenScoresInput>
    create: XOR<ContestCreateWithoutTokenScoresInput, ContestUncheckedCreateWithoutTokenScoresInput>
    where?: ContestWhereInput
  }

  export type ContestUpdateToOneWithWhereWithoutTokenScoresInput = {
    where?: ContestWhereInput
    data: XOR<ContestUpdateWithoutTokenScoresInput, ContestUncheckedUpdateWithoutTokenScoresInput>
  }

  export type ContestUpdateWithoutTokenScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutContestNestedInput
  }

  export type ContestUncheckedUpdateWithoutTokenScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    onChainAddress?: StringFieldUpdateOperationsInput | string
    format?: EnumContestFormatFieldUpdateOperationsInput | $Enums.ContestFormat
    size?: IntFieldUpdateOperationsInput | number
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumContestStatusFieldUpdateOperationsInput | $Enums.ContestStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contestTokens?: ContestTokenUncheckedUpdateManyWithoutContestNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutContestNestedInput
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
    contestEntries?: ContestEntryCreateNestedManyWithoutUserInput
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
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutTransactionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTransactionsInput, UserUncheckedCreateWithoutTransactionsInput>
  }

  export type TeamCreateWithoutTransactionInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutTeamsInput
    teamTokens?: TeamTokenCreateNestedManyWithoutTeamInput
    contestEntries?: ContestEntryCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutTransactionInput = {
    id?: string
    name: string
    userId: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
    teamTokens?: TeamTokenUncheckedCreateNestedManyWithoutTeamInput
    contestEntries?: ContestEntryUncheckedCreateNestedManyWithoutTeamInput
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
    contestEntries?: ContestEntryUpdateManyWithoutUserNestedInput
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
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutUserNestedInput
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
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutTeamsNestedInput
    teamTokens?: TeamTokenUpdateManyWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutTransactionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamCreateManyUserInput = {
    id?: string
    name: string
    teamSize: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestEntryCreateManyUserInput = {
    id?: string
    teamId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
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

  export type TeamUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teamTokens?: TeamTokenUncheckedUpdateManyWithoutTeamNestedInput
    transaction?: TransactionUncheckedUpdateOneWithoutTeamNestedInput
    contestEntries?: ContestEntryUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    teamSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneRequiredWithoutContestEntriesNestedInput
    contest?: ContestUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type TeamTokenCreateManyTeamInput = {
    id?: string
    tokenId: string
  }

  export type ContestEntryCreateManyTeamInput = {
    id?: string
    userId: string
    contestId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamTokenUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: TokenUpdateOneRequiredWithoutTeamTokensNestedInput
  }

  export type TeamTokenUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type TeamTokenUncheckedUpdateManyWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestEntryUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutContestEntriesNestedInput
    contest?: ContestUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeamTokenCreateManyTokenInput = {
    id?: string
    teamId: string
  }

  export type TokenMarketDataCreateManyTokenInput = {
    id?: string
    currentPrice?: Decimal | DecimalJsLike | number | string | null
    ath?: Decimal | DecimalJsLike | number | string | null
    atl?: Decimal | DecimalJsLike | number | string | null
    totalVolume?: Decimal | DecimalJsLike | number | string | null
    high24h?: Decimal | DecimalJsLike | number | string | null
    low24h?: Decimal | DecimalJsLike | number | string | null
    marketCap?: Decimal | DecimalJsLike | number | string | null
    marketCapRank?: number | null
    totalSupply?: Decimal | DecimalJsLike | number | string | null
    maxSupply?: Decimal | DecimalJsLike | number | string | null
    capturedAt?: Date | string
  }

  export type ContestTokenCreateManyTokenInput = {
    id?: string
    contestId: string
  }

  export type TokenScoreCreateManyTokenInput = {
    id?: string
    contestId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TeamTokenUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    team?: TeamUpdateOneRequiredWithoutTeamTokensNestedInput
  }

  export type TeamTokenUncheckedUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
  }

  export type TeamTokenUncheckedUpdateManyWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
  }

  export type TokenMarketDataUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenMarketDataUncheckedUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenMarketDataUncheckedUpdateManyWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    ath?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    atl?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    totalVolume?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    high24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    low24h?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCap?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    marketCapRank?: NullableIntFieldUpdateOperationsInput | number | null
    totalSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    maxSupply?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capturedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestTokenUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    contest?: ContestUpdateOneRequiredWithoutContestTokensNestedInput
  }

  export type ContestTokenUncheckedUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestTokenUncheckedUpdateManyWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
  }

  export type TokenScoreUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contest?: ContestUpdateOneRequiredWithoutTokenScoresNestedInput
  }

  export type TokenScoreUncheckedUpdateWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreUncheckedUpdateManyWithoutTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    contestId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestTokenCreateManyContestInput = {
    id?: string
    tokenId: string
  }

  export type ContestEntryCreateManyContestInput = {
    id?: string
    userId: string
    teamId: string
    totalPoints?: number
    joinedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TokenScoreCreateManyContestInput = {
    id?: string
    tokenId: string
    points?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContestTokenUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: TokenUpdateOneRequiredWithoutContestTokensNestedInput
  }

  export type ContestTokenUncheckedUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestTokenUncheckedUpdateManyWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
  }

  export type ContestEntryUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutContestEntriesNestedInput
    team?: TeamUpdateOneRequiredWithoutContestEntriesNestedInput
  }

  export type ContestEntryUncheckedUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContestEntryUncheckedUpdateManyWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    teamId?: StringFieldUpdateOperationsInput | string
    totalPoints?: IntFieldUpdateOperationsInput | number
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: TokenUpdateOneRequiredWithoutTokenScoresNestedInput
  }

  export type TokenScoreUncheckedUpdateWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TokenScoreUncheckedUpdateManyWithoutContestInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenId?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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