import { ErrorCtor } from './ErrorCtor';
import { FetchLike } from './FetchLike';
import { Logger } from './Logger';
import { Middleware } from './Middleware';

export interface ClientOptions {
  middleware?: Middleware[];
  fetch?: FetchLike;
  logger?: Logger;
  defaultErrorCtor?: ErrorCtor;
}
