import { JestEnvironment } from "@jest/environment";

export default {
  get : jest.fn().mockResolvedValue(),
  post : jest.fn().mockResolvedValue(),
  defaults:{headers:{post:[]}}
}