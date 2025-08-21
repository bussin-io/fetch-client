import { StdRequest } from './StdRequest';

export interface InternalRequest extends StdRequest {
  _url?: URL;
  _init?: RequestInit;
}
