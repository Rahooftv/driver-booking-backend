
import { UserDocument } from "../../models/userSchema"

declare namespace Express {
  export interface Request {
    user?: {
      id: any
    };
  }
}
