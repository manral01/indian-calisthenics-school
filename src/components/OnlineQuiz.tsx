// "Book your free demos" quiz for the online program.
// One question per screen, tap to answer. On submit the answers are saved to
// CalisthenicsHQ (Admin › Online Leads, coach Leads tab) and sent to the academy on WhatsApp.
import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/business";
import { LEADS_API, ONLINE, quizQuestions, type QuizField } from "../data/onlineProgram";
import { trackEvent } from "../analytics";

const Box = styled.div`
  padding: 24px 20px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid rgba(255, 106, 0, 0.3);
  box-shadow: ${({ theme }) => theme.shadows.glow};
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 32px;
  }
`;
const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 40px;
  margin-bottom: 10px;
  font-size: 0.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.muted};
  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 0 4px;
    color: ${({ theme }) => theme.colors.ink};
    background: none;
    font-weight: 700;
  }
`;
const Progress = styled.div<{ $pct: number }>`
  height: 6px;
  border-radius: 99px;
  background: #222;
  margin-bottom: 24px;
  overflow: hidden;
  &::after {
    content: "";
    display: block;
    height: 100%;
    width: ${({ $pct }) => $pct}%;
    background: ${({ theme }) => theme.gradients.fire};
    transition: width 0.3s ease;
  }
`;
const Q = styled.h3`
  font-size: clamp(1.35rem, 4vw, 1.7rem);
  margin-bottom: 18px;
`;
const Options = styled.div`
  display: grid;
  gap: 10px;
`;
const Option = styled.button<{ $on: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 54px;
  padding: 12px 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  text-align: left;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  background: ${({ $on }) => ($on ? "rgba(255, 106, 0, 0.12)" : "#0f0f0f")};
  border: 1.5px solid ${({ $on, theme }) => ($on ? theme.colors.accent : theme.colors.border)};
  transition: border-color 0.15s, background 0.15s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
  svg {
    flex: none;
    color: ${({ theme }) => theme.colors.accent};
  }
`;
const Field = styled.label`
  display: block;
  margin-bottom: 14px;
  span {
    display: block;
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.muted};
    margin-bottom: 6px;
  }
  input,
  textarea {
    width: 100%;
    min-height: 50px;
    padding: 12px 14px;
    border-radius: ${({ theme }) => theme.radius.sm};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: #0d0d0d;
    color: white;
    font: inherit;
    font-size: 16px; /* prevents iOS zoom on focus */
  }
  textarea {
    min-height: 90px;
    resize: vertical;
  }
  input:focus,
  textarea:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;
const Primary = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 54px;
  margin-top: 8px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.gradients.fire};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 1rem;
  font-weight: 800;
  &:disabled {
    opacity: 0.5;
  }
`;
const Small = styled.p`
  margin-top: 12px;
  font-size: 0.8rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;
const Err = styled.p`
  margin: -4px 0 12px;
  font-size: 0.85rem;
  color: #ff8a6a;
`;
const Done = styled.div`
  text-align: center;
  .tick {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin: 0 auto 16px;
    border-radius: 50%;
    background: ${({ theme }) => theme.gradients.fire};
    color: ${({ theme }) => theme.colors.onAccent};
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
    margin-bottom: 18px;
  }
  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 50px;
    padding: 0 22px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: ${({ theme }) => theme.gradients.fire};
    color: ${({ theme }) => theme.colors.onAccent};
    font-weight: 800;
  }
`;

type Answers = Partial<Record<QuizField, string>>;

const TOTAL = quizQuestions.length + 1; // + contact step

export const OnlineQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [healthNote, setHealthNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const q = quizQuestions[step];
  const onContact = step === quizQuestions.length;
  const needsHealthNote = q?.field === "health" && answers.health === q.options[1];

  const choose = (field: QuizField, value: string) => {
    setAnswers((a) => ({ ...a, [field]: value }));
    if (step === 0) trackEvent("demo_open", { from: "online_quiz" });
    // The "Yes, I'll tell you" answer waits for the note; everything else moves on
    if (!(field === "health" && value === quizQuestions.find((x) => x.field === "health")!.options[1])) {
      setTimeout(() => setStep((s) => s + 1), 180);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) return setError("Please enter your full name.");
    if (digits.length < 10) return setError("Please enter a valid WhatsApp number.");
    setError("");

    const health = answers.health === quizQuestions[5].options[1] ? healthNote.trim() || "Yes (will share)" : "None";
    const payload = {
      full_name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      persona: answers.persona ?? "",
      goal: answers.goal ?? "",
      fitness_level: answers.fitness_level ?? "",
      preferred_time: answers.preferred_time ?? "",
      days_per_week: answers.days_per_week ?? "",
      health_note: health === "None" ? "" : health,
      plan_interest: answers.plan_interest ?? "",
      source: "website_quiz",
    };

    // Save for the team (Admin › Online Leads). Don't wait: WhatsApp opens right away.
    try {
      void fetch(LEADS_API.url, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          apikey: LEADS_API.key,
          Authorization: `Bearer ${LEADS_API.key}`,
        },
        body: JSON.stringify({ p: payload }),
      }).catch(() => {});
    } catch {
      /* the WhatsApp message still carries everything */
    }

    const lines = [
      `Hi ICS! I'd like to book my ${ONLINE.freeDemos} free demo sessions for the online 40-minute workout.`,
      "",
      `Name: ${payload.full_name}`,
      `WhatsApp: ${payload.phone}`,
      ...(payload.city ? [`City: ${payload.city}`] : []),
      ...quizQuestions.map((x) => `${x.label}: ${x.field === "health" ? health : answers[x.field] ?? "-"}`),
    ];
    const wa = whatsappLink(lines.join("\n"));
    trackEvent("demo_submit", { from: "online_quiz" });
    trackEvent("whatsapp_click", { from: "online_quiz" });
    setWaUrl(wa ?? null);
    if (wa) window.open(wa, "_blank", "noopener");
  };

  if (waUrl !== null) {
    return (
      <Box>
        <Done>
          <div className="tick">
            <Check size={30} />
          </div>
          <Q>You're in, {name.trim().split(/\s+/)[0]}!</Q>
          <p>
            Just press <strong>Send</strong> in WhatsApp. Our team will reply with your batch and class link for
            your {ONLINE.freeDemos} free sessions.
          </p>
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> Open WhatsApp again
            </a>
          )}
        </Done>
      </Box>
    );
  }

  return (
    <Box>
      <Top>
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft size={16} /> Back
          </button>
        ) : (
          <span>Takes under a minute</span>
        )}
        <span>
          Step {step + 1} of {TOTAL}
        </span>
      </Top>
      <Progress $pct={((step + 1) / TOTAL) * 100} />

      {!onContact && q && (
        <>
          <Q>{q.question}</Q>
          <Options role="radiogroup" aria-label={q.question}>
            {q.options.map((o) => {
              const on = answers[q.field] === o;
              return (
                <Option key={o} type="button" role="radio" aria-checked={on} $on={on} onClick={() => choose(q.field, o)}>
                  {o}
                  {on && <Check size={18} aria-hidden="true" />}
                </Option>
              );
            })}
          </Options>
          {needsHealthNote && (
            <div style={{ marginTop: 16 }}>
              <Field>
                <span>Tell us briefly (optional)</span>
                <textarea
                  value={healthNote}
                  maxLength={300}
                  onChange={(e) => setHealthNote(e.target.value)}
                  placeholder="e.g. lower back pain, knee injury last year"
                />
              </Field>
              <Primary type="button" onClick={() => setStep((s) => s + 1)}>
                Next
              </Primary>
            </div>
          )}
        </>
      )}

      {onContact && (
        <form onSubmit={submit} noValidate>
          <Q>Last step: where do we send your class link?</Q>
          <Field>
            <span>Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} required />
          </Field>
          <Field>
            <span>WhatsApp number</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
              placeholder="98765 43210"
              required
            />
          </Field>
          <Field>
            <span>City (optional)</span>
            <input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" maxLength={60} />
          </Field>
          {error && <Err role="alert">{error}</Err>}
          <Primary type="submit">
            <MessageCircle size={18} /> Book my {ONLINE.freeDemos} free sessions
          </Primary>
          <Small>This opens WhatsApp with your answers. Just press Send.</Small>
        </form>
      )}
    </Box>
  );
};
