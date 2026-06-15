import { TimestampParser } from "../handlers/TimestampParser";
import { UserIdValidator } from "../handlers/UserIdValidator";
import { IpValidator } from "../handlers/IpValidator";
import { AbstractHandler } from "../AbstractHandler";

export function buildAccessLogChain(): AbstractHandler {
  const timestamp = new TimestampParser();
  const userId = new UserIdValidator();
  const ip = new IpValidator();

  timestamp.setNext(userId).setNext(ip);

  return timestamp;
}