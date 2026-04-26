import { z } from 'zod';

class BaseDTO {
  static schema = z.object({});

  static validate(data) {
    const safeParse = this.schema.safeParse(data);

    if (!safeParse.success) {
      const error = z.treeifyError(safeParse.error);
      return { error: error.properties, data: null };
    }

    return { error: null, data: safeParse.data };
  }
}

export default BaseDTO;