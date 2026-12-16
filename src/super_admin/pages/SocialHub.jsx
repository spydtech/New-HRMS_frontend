import { useState } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, CalendarClock, RefreshCw, Send, Sparkles, Trash2, Wand2 } from "lucide-react";
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { platformAPI } from "../../services/api";
import { useToast } from "../ui/Toast";
import { extractError } from "../../lib/format";

const PLATFORMS = [
  { id: "linkedin", label: "LinkedIn", icon: FaLinkedin },
  { id: "twitter", label: "X / Twitter", icon: FaXTwitter },
  { id: "facebook", label: "Facebook", icon: FaFacebook },
];

const STATUS_STYLES = {
  draft: "bg-slate-100 text-slate-600",
  scheduled: "bg-sky-100 text-sky-700",
  published: "bg-emerald-100 text-emerald-700",
  partial: "bg-amber-100 text-amber-700",
  failed: "bg-rose-100 text-rose-700",
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

const toDate = (value) => (value ? new Date(/Z|[+-]\d\d:\d\d$/.test(value) ? value : `${value}Z`) : null);
const fmt = (value) => (value ? toDate(value).toLocaleString() : "-");

function PlatformPicker({ value, onChange, channels }) {
  const toggle = (id) => onChange(value.includes(id) ? value.filter((p) => p !== id) : [...value, id]);
  return (
    <div className="flex flex-wrap gap-2">
      {PLATFORMS.map(({ id, label, icon: Icon }) => {
        const on = value.includes(id);
        return (
          <button
            key={id}
            type="button"
            onClick={() => toggle(id)}
            aria-pressed={on}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              on ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
            <span
              className={`h-2 w-2 rounded-full ${channels?.[id] ? "bg-emerald-500" : "bg-slate-300"}`}
              title={channels?.[id] ? "Connected" : "Not configured"}
            />
          </button>
        );
      })}
    </div>
  );
}

PlatformPicker.propTypes = {
  value: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  channels: PropTypes.object,
};

export default function SocialHub() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");
  const [platforms, setPlatforms] = useState(["linkedin", "twitter"]);
  const [scheduleAt, setScheduleAt] = useState("");

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["platform-social"],
    queryFn: () => platformAPI.getSocialOverview().then((r) => r.data?.data),
    refetchInterval: 30000,
  });

  const channels = data?.channels;
  const settings = data?.settings;
  const posts = data?.posts ?? [];
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["platform-social"] });
  const onError = (e) => toast.error(extractError(e));

  const create = useMutation({
    mutationFn: (payload) => platformAPI.createSocialPost(payload),
    onSuccess: (res, vars) => {
      const post = res.data?.data;
      if (vars.action === "now") {
        if (post?.status === "published") toast.success("Published to all selected platforms");
        else toast.error("Not fully published - see the result details below");
      } else {
        toast.success(vars.action === "schedule" ? "Post scheduled" : "Draft saved");
      }
      setContent("");
      setScheduleAt("");
      refresh();
    },
    onError,
  });
  const publish = useMutation({
    mutationFn: (id) => platformAPI.publishSocialPost(id),
    onSuccess: refresh,
    onError,
  });
  const remove = useMutation({
    mutationFn: (id) => platformAPI.deleteSocialPost(id),
    onSuccess: () => {
      toast.success("Post deleted");
      refresh();
    },
    onError,
  });
  const saveSettings = useMutation({
    mutationFn: (payload) => platformAPI.updateSocialSettings(payload),
    onSuccess: () => {
      toast.success("Auto-promotion settings saved");
      refresh();
    },
    onError,
  });
  const generate = useMutation({
    mutationFn: () => platformAPI.generateSocialCopy(),
    onSuccess: (res) => setContent(res.data?.data?.content ?? ""),
    onError,
  });
  const runAuto = useMutation({
    mutationFn: () => platformAPI.runSocialAutoPromotion(),
    onSuccess: () => {
      toast.success("RubicHR promotion post created");
      refresh();
    },
    onError,
  });

  const submit = (action) => {
    if (!content.trim()) return toast.error("Write the post content first");
    if (!platforms.length) return toast.error("Select at least one platform");
    if (action === "schedule" && !scheduleAt) return toast.error("Pick a date and time");
    create.mutate({
      content: content.trim(),
      platforms,
      action,
      scheduled_at: action === "schedule" ? new Date(scheduleAt).toISOString() : null,
    });
  };

  const notConfigured = channels && !channels.enabled;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Social hub</h1>
          <p className="text-sm text-slate-500">Promote RubicHR automatically and publish manual posts.</p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        >
          <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} aria-hidden="true" /> Refresh
        </button>
      </header>

      {isError && (
        <p className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{extractError(error)}</p>
      )}
      {notConfigured && (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Social posting is switched off on the server. Set ENABLE_SOCIAL_POSTING and add LinkedIn, X or Buffer
          credentials; until then posts are recorded but not sent.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="space-y-4 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm lg:col-span-3">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <Send size={18} aria-hidden="true" /> Compose post
          </h2>
          <textarea
            className={`${fieldClass} min-h-[140px]`}
            placeholder="What should RubicHR say?"
            value={content}
            maxLength={3000}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{content.length}/3000 (X is trimmed to 280)</span>
            <button
              type="button"
              onClick={() => generate.mutate()}
              disabled={generate.isPending}
              className="flex items-center gap-1 font-medium text-indigo-600 disabled:opacity-50"
            >
              <Wand2 size={14} aria-hidden="true" /> {generate.isPending ? "Generating..." : "Generate RubicHR copy"}
            </button>
          </div>
          <PlatformPicker value={platforms} onChange={setPlatforms} channels={channels} />
          <div className="flex flex-wrap items-end gap-3">
            <button
              type="button"
              disabled={create.isPending}
              onClick={() => submit("now")}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
            >
              Post now
            </button>
            <button
              type="button"
              disabled={create.isPending}
              onClick={() => submit("draft")}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 disabled:opacity-50"
            >
              Save draft
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="datetime-local"
                className={`${fieldClass} w-auto`}
                aria-label="Schedule time"
                value={scheduleAt}
                onChange={(e) => setScheduleAt(e.target.value)}
              />
              <button
                type="button"
                disabled={create.isPending}
                onClick={() => submit("schedule")}
                className="flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-medium text-sky-700 disabled:opacity-50"
              >
                <CalendarClock size={16} aria-hidden="true" /> Schedule
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm lg:col-span-2">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <Bot size={18} aria-hidden="true" /> Auto-promotion
          </h2>
          {settings ? (
            <>
              <label className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
                <span className="font-medium text-slate-700">Promote RubicHR automatically</span>
                <input
                  type="checkbox"
                  className="h-5 w-5"
                  checked={settings.auto_enabled}
                  onChange={(e) => saveSettings.mutate({ auto_enabled: e.target.checked })}
                />
              </label>
              <label className="block text-sm text-slate-600">
                Post every
                <select
                  className={`${fieldClass} mt-1`}
                  value={settings.interval_hours}
                  onChange={(e) => saveSettings.mutate({ interval_hours: Number(e.target.value) })}
                >
                  {[6, 12, 24, 48, 72, 168].map((h) => (
                    <option key={h} value={h}>
                      {h < 24 ? `${h} hours` : `${h / 24} day${h === 24 ? "" : "s"}`}
                    </option>
                  ))}
                </select>
              </label>
              <div>
                <p className="mb-2 text-sm text-slate-600">Platforms</p>
                <PlatformPicker
                  value={settings.platforms}
                  channels={channels}
                  onChange={(next) => next.length && saveSettings.mutate({ platforms: next })}
                />
              </div>
              <p className="text-xs text-slate-500">Last auto post: {fmt(settings.last_auto_at)}</p>
              <button
                type="button"
                disabled={runAuto.isPending}
                onClick={() => runAuto.mutate()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
              >
                <Sparkles size={16} aria-hidden="true" /> {runAuto.isPending ? "Posting..." : "Promote RubicHR now"}
              </button>
            </>
          ) : (
            <p className="text-sm text-slate-500">{isLoading ? "Loading..." : "Unavailable"}</p>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm">
        <h2 className="mb-4 font-semibold text-slate-900">Post history</h2>
        {posts.length === 0 && <p className="text-sm text-slate-500">No posts yet.</p>}
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.id} className="rounded-xl border border-slate-100 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`rounded-full px-2 py-0.5 font-medium ${STATUS_STYLES[post.status] ?? STATUS_STYLES.draft}`}>
                    {post.status}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">{post.source}</span>
                  <span className="text-slate-500">
                    {post.status === "scheduled" ? `Scheduled ${fmt(post.scheduled_at)}` : fmt(post.published_at || post.created_at)}
                  </span>
                </div>
                <div className="flex gap-2">
                  {["draft", "scheduled", "failed"].includes(post.status) && (
                    <button
                      type="button"
                      disabled={publish.isPending}
                      onClick={() => publish.mutate(post.id)}
                      className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-indigo-600"
                    >
                      {post.status === "failed" ? "Retry" : "Publish now"}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Delete post"
                    onClick={() => remove.mutate(post.id)}
                    className="rounded-lg border border-slate-200 p-1.5 text-rose-600"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">{post.content}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {post.platforms.map((p) => {
                  const r = post.results?.[p];
                  const tone = !r ? "bg-slate-100 text-slate-600" : r.posted ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700";
                  return (
                    <span key={p} className={`rounded-full px-2 py-0.5 ${tone}`}>
                      {p}
                      {r ? `: ${r.message}` : ""}
                    </span>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
