import { InternalRequest } from './InternalRequest';
import { StdResponse } from './StdResponse';

export type Middleware = (
  req: InternalRequest,
  next: (req?: InternalRequest) => Promise<StdResponse<any>>,
) => Promise<StdResponse<any>>;
