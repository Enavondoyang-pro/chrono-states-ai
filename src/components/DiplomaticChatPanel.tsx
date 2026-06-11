import { useMemo, useState } from "react";
import { getMapCountryByCoreCountryId } from "../data/mapCountryRegistry";
import { createWorldCountryProfile } from "../engine/worldProfile";
import { getWorldDiplomacyState } from "../engine/simulation";
import type {
  Country,
  CountryId,
  DiplomaticChatThread,
  GameState,
  MapCountrySelection,
} from "../types/game";
import "./DiplomaticChatPanel.css";

type DiplomaticChatPanelProps = {
  isOpen: boolean;
  gameState: GameState;
  playerCountry: Country;
  selectedCountry: MapCountrySelection;
  isBusy: boolean;
  onClose: () => void;
  onStartChat: (target: MapCountrySelection) => void;
  onStartGroupChat: (targets: MapCountrySelection[]) => void;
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
  onStartGroupChat,
  onSelectChat,
  onSendMessage,
}: DiplomaticChatPanelProps) {
  const [draftMessage, setDraftMessage] = useState("");
  const [groupSelection, setGroupSelection] = useState<CountryId[]>([]);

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

  const groupCandidates = useMemo(() => {
    return gameState.countries.filter(
      (country) =>
        country.id !== gameState.playerCountryId &&
        country.statusToPlayer !== "war"
    );
  }, [gameState.countries, gameState.playerCountryId]);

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

  function toggleGroupCountry(countryId: CountryId) {
    setGroupSelection((currentSelection) => {
      if (currentSelection.includes(countryId)) {
        return currentSelection.filter((id) => id !== countryId);
      }

      return [...currentSelection, countryId];
    });
  }

  function handleCreateGroupChat() {
    if (groupSelection.length < 2) {
      alert("Выберите минимум две страны для группового чата.");
      return;
    }

    const targets = groupSelection
      .map((countryId) => {
        const country = gameState.countries.find((item) => item.id === countryId);

        if (!country) {
          return null;
        }

        return createSelectionFromCountry(gameState, country);
      })
      .filter((target): target is MapCountrySelection => target !== null);

    onStartGroupChat(targets);
    setGroupSelection([]);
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

          <div className="diplomatic-group-panel">
            <strong>Групповой чат</strong>
            <div className="diplomatic-group-options">
              {groupCandidates.map((country) => (
                <label key={country.id} className="diplomatic-group-option">
                  <input
                    type="checkbox"
                    checked={groupSelection.includes(country.id)}
                    onChange={() => toggleGroupCountry(country.id)}
                    disabled={isBusy}
                  />
                  {country.shortName}
                </label>
              ))}
            </div>
            <button
              type="button"
              disabled={isBusy || groupSelection.length < 2}
              onClick={handleCreateGroupChat}
            >
              Создать групповой чат
            </button>
          </div>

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
              Выберите чат, начните переговоры с выбранной страной или создайте
              групповой диалог.
            </p>
          ) : (
            <>
              <div className="diplomatic-chat-thread-head">
                <strong>{activeChat.targetName}</strong>
                <span>
                  {activeChat.isGroup
                    ? `Группа · ${playerCountry.shortName}`
                    : playerCountry.shortName}
                </span>
              </div>

              {activeChat.isGroup && (
                <p className="diplomatic-chat-participants">
                  Участники: {activeChat.participantNames.join(", ")}
                </p>
              )}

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
      <strong>
        {chat.isGroup ? "👥 " : ""}
        {chat.targetName}
      </strong>
      <span>{lastMessage?.content ?? "Новый чат"}</span>
    </button>
  );
}

function createSelectionFromCountry(
  gameState: GameState,
  country: Country
): MapCountrySelection {
  const mapCountry = getMapCountryByCoreCountryId(country.id);
  const geoId = mapCountry?.geoId ?? country.id;
  const diplomacyState = getWorldDiplomacyState(gameState, geoId, country.id);
  const profile = createWorldCountryProfile({
    geoId,
    name: country.name,
    coordinates: [0, 0],
    country,
  });

  return {
    geoId,
    iso3: mapCountry?.iso3 ?? null,
    name: country.name,
    actionTargetName: country.name,
    linkedCountryId: country.id,
    isCoreCountry: true,
    isPlayable: true,
    relationToPlayer: diplomacyState.relationToPlayer,
    statusToPlayer: diplomacyState.statusToPlayer,
    profile,
  };
}
