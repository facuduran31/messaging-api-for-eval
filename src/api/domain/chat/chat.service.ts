import Paginated from "../../types/paginated";
import ChatRepository from "./chat.repository";
import { Message, SendMessageResponse } from "./chat.types";

export default class ChatService {
  private readonly chatRepository: ChatRepository;

  constructor() {
    this.chatRepository = new ChatRepository();
  }

  public async getEvents(
    limit: number,
    offset: number,
  ): Promise<Paginated<Message>> {
    return this.chatRepository.getEvents<Message>(limit, offset);
  }

  public async sendTextMessage(text: string): Promise<SendMessageResponse> {
    return this.chatRepository.sendTextMessage<SendMessageResponse>(text);
  }

  public async sendImageMessage(
    uri: string,
    caption?: string,
  ): Promise<SendMessageResponse> {
    return this.chatRepository.sendImageMessage<SendMessageResponse>(
      uri,
      caption,
    );
  }
}
