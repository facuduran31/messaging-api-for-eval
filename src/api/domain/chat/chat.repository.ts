import { HttpService } from "../../baseRepositories/api/http/axios/axios-http-service";
import ApiRepository from "../../baseRepositories/api/respository";
import { RequestData } from "../../http/Http";
import Paginated from "../../types/paginated";

export default class ChatRepository extends ApiRepository {
  constructor() {
    super("messages");
  }

  public async getEvents<T>(
    limit: number,
    offset: number,
  ): Promise<Paginated<T>> {
    const data: RequestData = {
      endpoint: `${this.endpoint}`,
      params: { limit, offset },
    };

    return HttpService.getAsync(data);
  }

  public async sendTextMessage<T>(text: string): Promise<T> {
    const data: RequestData = {
      endpoint: `${this.endpoint}/send-text`,
      body: { text },
    };

    return HttpService.postAsync(data);
  }

  public async sendImageMessage<T>(uri: string, caption?: string): Promise<T> {
    const form = new FormData();

    const filename = `image-${Date.now()}.jpg`;

    form.append("image", {
      uri,
      name: filename,
      type: "image/jpeg",
    } as any);

    if (caption && caption.trim().length > 0) {
      form.append("caption", caption.trim());
    }

    const data: RequestData = {
      endpoint: `${this.endpoint}/send-image`,
      body: form,
      headers: {},
    };

    return HttpService.postAsync(data);
  }
}
