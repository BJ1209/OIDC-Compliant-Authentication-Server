import type { Response } from 'express';

class APIResponse {
  static ok(res: Response, message: string, data: any = null) {
    return res.status(200).json({
      success: true,
      message,
      data
    });
  };

  static created(res: Response, message: string, data: any = null) {
    return res.status(201).json({
      success: true,
      message,
      data
    });
  }

  static noContent(res: Response) {
    return res.status(204).send();
  }

  static redirect(res: Response, message: string, redirectUri: string) {
    return res.status(302).redirect(redirectUri);
  }
}

export default APIResponse;