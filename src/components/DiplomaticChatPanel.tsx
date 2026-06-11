import { useMemo, useState } from "react";
import type { Country, DiplomaticChatThread, GameState, MapCountrySelection } from "../types/game";
import "./DiplomaticChatPanel.css";

type DiplomaticChatPanelProps = {
  isOpen: boolean;
  gameState: GameState;
  playerCountry: Country;
  selectedCountry: MapCountrySelection;
  isBusy: boolean;
  onClose: () => void;
  onStartChat: (target: MapCountrySelection) => void;
  onSelectChat: (chatId: string) => void;
  onSendMessage: (chatId: string, message: string) => Promise<void>;
};

export function DiplomaticChatPanel({
  isOpen,
  gameState,
  playerCountry,
  selectedCountry,
  isBusy,
  onClose,
  onStartChat,
  onSelectChat,
  onSendMessage,
}: DiplomaticChatPanelProps) {
  const [draftMessage, setDraftMessage] = useState("");

  const activeChat = useMemo(() => {
    if (!gameState.activeChatId) {
      return null;
    }

    return (
      gameState.diplomaticChats.find(
        (chat) => chat.id === gameState.activeChatId
      ) ?? null
    );
  }, [gameState.activeChatId, gameState.diplomaticChats]);

  if (!isOpen) {
    return null;
  }

  async function handleSendMessage() {
    if (!activeChat || !draftMessage.trim() || isBusy) {
      return;
    }

    const message = draftMessage.trim();
    setDraftMessage("");
    await onSendMessage(activeChat.id, message);
  }

  return (
    <aside className="diplomatic-chat-panel" aria-label="Diplomatic Chat">
      <header className="diplomatic-chat-header">
        <div>
          <span>💬 Chats</span>
          <h2>Дипломатия</h2>
        </div>

        <button type="button" onClick={onClose} disabled={isBusy}>
          ✕
        </button>
      </header>

      <div className="diplomatic-chat-layout">
        <section className="diplomatic-chat-list">
          <button
            type="button"
            className="diplomatic-chat-start"
            disabled={isBusy || selectedCountry.statusToPlayer === "player"}
            onClick={() => onStartChat(selectedCountry)}
          >
            Чат с {selectedCountry.actionTargetName}
          </button>

          {gameState.diplomaticChats.map((chat) => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === gameState.activeChatId}
              onSelect={() => onSelectChat(chat.id)}
            />
          ))}
        </section>

        <section className="diplomatic-chat-thread">
          {!activeChat ? (
            <p className="diplomatic-chat-empty">
              Выберите чат или начните переговоры с выбранной страной.
            </p>
          ) : (
            <>
              <div className="diplomatic-chat-thread-head">
                <strong>{activeChat.targetName}</strong>
                <span>{playerCountry.shortName}</span>
              </div>

              <div className="diplomatic-chat-messages">
                {activeChat.messages.length === 0 ? (
                  <p className="diplomatic-chat-empty">
                    Переписка пуста. Напишите первое послание.
                  </p>
                ) : (
                  activeChat.messages.map((message) => (
                    <article
                      key={message.id}
                      className={
                        message.role === "player"
                          ? "diplomatic-message diplomatic-message-player"
                          : "diplomatic-message diplomatic-message-nation"
                      }
                    >
                      <strong>{message.authorName}</strong>
                      <p>{message.content}</p>
                    </article>
                  ))
                )}
              </div>

              <div className="diplomatic-chat-compose">
                <textarea
                  value={draftMessage}
                  onChange={(event) => setDraftMessage(event.target.value)}
                  placeholder={`Послание для ${activeChat.targetName}...`}
                  disabled={isBusy}
                />

                <button
                  type="button"
                  className="primary-button"
                  disabled={isBusy || draftMessage.trim().length === 0}
                  onClick={handleSendMessage}
                >
                  {isBusy ? "AI отвечает..." : "Отправить"}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </aside>
  );
}

function ChatListItem({
  chat,
  isActive,
  onSelect,
}: {
  chat: DiplomaticChatThread;
  isActive: boolean;
  onSelect: () => void;
}) {
  const lastMessage = chat.messages[chat.messages.length - 1];

  return (
    <button
      type="button"
      className={
        isActive
          ? "diplomatic-chat-item diplomatic-chat-item-active"
          : "diplomatic-chat-item"
      }
      onClick={onSelect}
    >
      <strong>{chat.targetName}</strong>
      <span>{lastMessage?.content ?? "Новый чат"}</span>
    </button>
  );
}
