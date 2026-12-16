import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  AlertCircle,
  BookOpen,
  FileText,
  LoaderCircle,
  Send,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { aiAssistantAPI, supportAPI } from "../../services/api";

const POLICY_PROMPTS = [
  "What is our annual leave policy?",
  "How does the sick leave policy work?",
  "Can unused leave be carried forward?",
];

const WORKSPACE_PROMPTS = [
  "My leave requests",
  "My leave balance",
  "My recent attendance",
  "My pending tasks",
  "Upcoming holidays",
  "My payslip status",
  "How do I apply for leave?",
  "How do I request a module?",
];

const errorMessage = (error) =>
  error?.response?.data?.detail ||
  error?.message ||
  "The assistant could not complete this request.";

export default function AIAssistant({ canManageDocuments = false, canManageSupport = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("workspace");
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [documentError, setDocumentError] = useState("");
  const [chatError, setChatError] = useState("");
  const [supportDraft, setSupportDraft] = useState(null);
  const fileInputRef = useRef(null);
  const scrollRef = useRef(null);
  const showLibrary = canManageDocuments && mode === "policy";

  const loadDocuments = useCallback(async () => {
    if (!canManageDocuments) return;
    setDocumentsLoading(true);
    setDocumentError("");
    try {
      const { data } = await aiAssistantAPI.listDocuments();
      setDocuments(data);
    } catch (error) {
      setDocumentError(errorMessage(error));
    } finally {
      setDocumentsLoading(false);
    }
  }, [canManageDocuments]);

  useEffect(() => {
    if (isOpen && showLibrary) loadDocuments();
  }, [isOpen, showLibrary, loadDocuments]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [isOpen, messages, asking]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handleOpenAssistant = (event) => {
      setMode("workspace");
      setIsOpen(true);
      if (typeof event.detail?.question === "string") {
        setQuestion(event.detail.question);
      }
    };
    window.addEventListener("hrms:open-ai-assistant", handleOpenAssistant);
    return () => window.removeEventListener("hrms:open-ai-assistant", handleOpenAssistant);
  }, []);

  const sendQuestion = async (value) => {
    const text = value.trim();
    if (!text || asking) return;

    setChatError("");
    setQuestion("");
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", text },
    ]);
    if (mode === "workspace" && canManageSupport && /^create support ticket\s*:/i.test(text)) {
      setSupportDraft(null);
      const parts = text.replace(/^create support ticket\s*:/i, "").split("|");
      const subject = (parts.shift() || "").trim();
      const description = parts.join("|").trim();
      if (subject.length < 3 || subject.length > 200 || description.length < 5 || description.length > 5000) {
        setChatError("Use: Create support ticket: subject | description. Subject must be 3–200 characters and description 5–5000 characters.");
        return;
      }
      setSupportDraft({ subject, description, category: "service_issue", priority: "medium" });
      return;
    }
    setAsking(true);
    try {
      const { data } = await aiAssistantAPI.ask(text, mode);
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: data.answer,
          sources: data.sources || [],
        },
      ]);
    } catch (error) {
      setChatError(errorMessage(error));
    } finally {
      setAsking(false);
    }
  };

  const submitSupportDraft = async () => {
    if (!supportDraft || asking) return;
    setAsking(true);
    setChatError("");
    try {
      const { data } = await supportAPI.createTicket(supportDraft);
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", text: `Support ticket #${data.id} created. Open Support to follow up.`, sources: [] },
      ]);
      setSupportDraft(null);
    } catch (error) {
      setChatError(errorMessage(error));
    } finally {
      setAsking(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendQuestion(question);
  };

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setDocumentError("Choose a PDF policy document.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setDocumentError("PDFs must be 10 MB or smaller.");
      return;
    }

    setUploading(true);
    setDocumentError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      await aiAssistantAPI.uploadDocument(formData);
      await loadDocuments();
    } catch (error) {
      setDocumentError(errorMessage(error));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (document) => {
    if (!window.confirm(`Delete "${document.file_name}" from the policy assistant?`)) {
      return;
    }
    setDocumentError("");
    try {
      await aiAssistantAPI.deleteDocument(document.id);
      setDocuments((current) => current.filter((item) => item.id !== document.id));
    } catch (error) {
      setDocumentError(errorMessage(error));
    }
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close AI HR Assistant"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[99] bg-slate-950/25 backdrop-blur-[1px] sm:hidden"
        />
      )}
      {isOpen && (
        <section
          id="ai-assistant-panel"
          role="dialog"
          aria-labelledby="ai-assistant-title"
          className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col gap-2 overflow-hidden bg-slate-100/95 p-2 shadow-2xl backdrop-blur-2xl sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(720px,calc(100dvh-7rem))] sm:w-[min(820px,calc(100vw-2rem))] sm:gap-3 sm:rounded-3xl sm:border sm:border-white/60 sm:p-4"
        >
      <header className="shrink-0 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-3 shadow-sm backdrop-blur-xl sm:rounded-3xl sm:p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] text-white shadow-lg">
            <Sparkles size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              Your HRMS companion
            </p>
            <h1 id="ai-assistant-title" className="mt-1 text-xl font-bold text-slate-900">
              AI HR Assistant
            </h1>
            <p className="mt-2 hidden max-w-2xl text-sm leading-6 text-slate-600 sm:block">
              Get help with your workspace, your records, and company policies.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close AI HR Assistant"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-100 bg-sky-50/80 px-3 py-2 text-xs leading-5 text-sky-900">
          <BookOpen size={15} className="mt-0.5 shrink-0" />
          Workspace answers use only your records and cannot change data.
          Policy search sends questions and retrieved excerpts to the configured AI provider;
          do not enter private information.
        </div>
      </header>

      <div
        className={`grid gap-5 ${
          showLibrary
            ? "min-h-0 flex-1 auto-rows-[minmax(0,1fr)_auto] overflow-y-auto lg:grid-cols-[minmax(0,1fr)_300px] lg:grid-rows-1 lg:overflow-hidden"
            : "min-h-0 flex-1 grid-cols-1"
        }`}
      >
        <div className="flex min-h-0 flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-sm backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                {mode === "workspace" ? "Workspace help" : "Policy search"}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {mode === "workspace" ? "Read-only HRMS help" : "Answers based on indexed company documents"}
              </p>
            </div>
            <Sparkles className="text-[var(--primary)]" size={18} />
          </div>

          <div
            ref={scrollRef}
            className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="mx-auto flex min-h-[220px] max-w-lg flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <BookOpen size={25} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  What would you like to know?
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {mode === "workspace"
                    ? "Choose a quick action below or ask about supported workspace tasks."
                    : "Ask about an indexed policy. The assistant will say if it cannot find an answer."}
                </p>
              </div>
            ) : (
              messages.map((message) => (
                <article
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${
                      message.role === "user"
                        ? "rounded-br-md bg-[var(--primary)] text-white"
                        : "rounded-bl-md border border-slate-100 bg-slate-50 text-slate-800"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.text}</p>
                    {!!message.sources?.length && (
                      <div className="mt-3 border-t border-slate-200/80 pt-2">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          Sources
                        </p>
                        <ul className="space-y-1">
                          {message.sources.map((source) => (
                            <li
                              key={`${source.document_id}-${source.page}`}
                              className="flex items-center gap-1.5 text-xs text-slate-600"
                            >
                              <FileText size={13} className="shrink-0" />
                              <span className="truncate">{source.file_name}</span>
                              <span className="shrink-0 text-slate-400">
                                · page {source.page}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              ))
            )}
            {asking && (
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <LoaderCircle size={16} className="animate-spin text-[var(--primary)]" />
                {mode === "workspace" ? "Checking your workspace…" : "Searching your company policies…"}
              </div>
            )}
          </div>

          {chatError && (
            <div
              role="alert"
              className="mx-4 mb-2 flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              {chatError}
            </div>
          )}

          <div className="shrink-0 border-t border-slate-100 px-3 pt-3 sm:px-4">
            <div className="flex gap-2" role="group" aria-label="Assistant mode">
              {[
                { value: "workspace", label: "Workspace" },
                { value: "policy", label: "Policy search" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  disabled={asking}
                  aria-pressed={mode === item.value}
                  onClick={() => { setMode(item.value); setChatError(""); }}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] disabled:opacity-50 ${
                    mode === item.value ? "bg-[var(--primary)] text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {(mode === "workspace"
                ? [...WORKSPACE_PROMPTS, ...(canManageSupport ? ["Support ticket status", "Create support ticket"] : [])]
                : POLICY_PROMPTS).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  disabled={asking}
                  className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {supportDraft && (
            <div className="shrink-0 border-t border-slate-200 bg-white p-3 text-sm">
              <p className="font-semibold">Confirm support ticket</p>
              <p className="break-words">{supportDraft.subject}</p>
              <p className="max-h-20 overflow-y-auto whitespace-pre-wrap break-words">{supportDraft.description}</p>
              <p className="text-xs text-slate-500">Category: service issue · Priority: medium</p>
              <div className="mt-2 flex gap-2">
                <button type="button" disabled={asking} onClick={submitSupportDraft} className="rounded bg-indigo-600 px-3 py-1 text-white disabled:opacity-50">Create ticket</button>
                <button type="button" disabled={asking} onClick={() => setSupportDraft(null)} className="rounded border px-3 py-1">Cancel</button>
              </div>
            </div>
          )}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-slate-100 p-3 sm:p-4">
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary)]/10">
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSubmit(event);
                  }
                }}
                maxLength={3000}
                rows={1}
                placeholder={mode === "workspace" ? "Ask about your workspace…" : "Ask a policy question…"}
                aria-label="Ask the AI HR assistant"
                className="max-h-32 min-h-10 flex-1 resize-y border-0 bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0"
              />
              <button
                type="submit"
                disabled={!question.trim() || asking}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send question"
              >
                {asking ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <Send size={17} />
                )}
              </button>
            </div>
            <p className="mt-2 px-1 text-[10px] text-slate-400">
              Enter to send · Shift + Enter for a new line
            </p>
          </form>
        </div>

        {showLibrary && (
          <aside className="flex min-h-[220px] flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-sm backdrop-blur-xl lg:min-h-0">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Policy library</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Upload PDFs for automatic indexing
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex h-9 items-center gap-2 rounded-xl bg-[var(--primary)] px-3 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              >
                {uploading ? (
                  <LoaderCircle size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                Add PDF
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={handleUpload}
              />
            </div>

            {documentError && (
              <div
                role="alert"
                className="m-3 flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700"
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                {documentError}
              </div>
            )}

            <div className="max-h-[220px] space-y-2 overflow-y-auto p-3 lg:max-h-none lg:flex-1">
              {documentsLoading ? (
                <p className="py-8 text-center text-xs text-slate-500">
                  Loading policy documents…
                </p>
              ) : documents.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center">
                  <FileText size={22} className="mx-auto text-slate-300" />
                  <p className="mt-2 text-xs font-medium text-slate-700">
                    No policies uploaded
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Add your company handbook or HR policy PDF to get started.
                  </p>
                </div>
              ) : (
                documents.map((document) => (
                  <div
                    key={document.id}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--primary)] shadow-sm">
                      <FileText size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-800">
                        {document.file_name}
                      </p>
                      <p
                        className={`mt-1 text-[10px] capitalize ${
                          document.status === "indexed"
                            ? "text-emerald-700"
                            : document.status === "failed"
                            ? "text-rose-600"
                            : "text-amber-700"
                        }`}
                      >
                        {document.status === "indexed"
                          ? `${document.chunk_count} sections indexed`
                          : document.status}
                      </p>
                      {document.error_message && (
                        <p className="mt-1 text-[10px] leading-4 text-rose-600">
                          {document.error_message}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(document)}
                      disabled={document.status === "processing"}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40"
                      aria-label={`Delete ${document.file_name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}
      </div>
        </section>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="ai-assistant-panel"
        aria-label={isOpen ? "Close AI HR Assistant" : "Open AI HR Assistant"}
        className={`fixed bottom-4 right-4 z-[101] ${isOpen ? "hidden sm:inline-flex" : "inline-flex"} h-12 w-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] text-sm font-semibold text-white shadow-xl shadow-[var(--primary)]/25 transition hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary)]/30 sm:bottom-5 sm:right-5 sm:h-14 sm:w-auto sm:px-5`}
      >
        {isOpen ? <X size={19} /> : <Sparkles size={19} />}
        <span className="hidden sm:inline">{isOpen ? "Close" : "AI Assistant"}</span>
      </button>
    </>
  );
}

AIAssistant.propTypes = {
  canManageDocuments: PropTypes.bool,
  canManageSupport: PropTypes.bool,
};
