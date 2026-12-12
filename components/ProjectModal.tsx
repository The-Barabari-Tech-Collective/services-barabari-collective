"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { LeadForm } from "./LeadForm";

type OpenOptions = { service?: string };
type ProjectModalContextValue = { open: (options?: OpenOptions) => void };

const ProjectModalContext = createContext<ProjectModalContextValue | null>(null);

export function useProjectModal() {
  const ctx = useContext(ProjectModalContext);
  if (!ctx) throw new Error("useProjectModal must be used inside <ProjectModalProvider>");
  return ctx;
}

/**
 * Uses the native <dialog> element: it traps keyboard focus, closes on Escape,
 * hides the rest of the page from screen readers, and returns focus to the
 * button that opened it.
 */
export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState<string | undefined>();
  // Changing the key remounts the form, so each opening starts clean.
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((options?: OpenOptions) => {
    setService(options?.service);
    setFormKey((k) => k + 1);
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <ProjectModalContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="projectModalTitle"
        onClick={(e) => {
          // A click on the dialog element itself (not its card) is a backdrop click.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="modal-card">
          <button type="button" className="modal-close" onClick={close} aria-label="Close">
            &times;
          </button>
          <p className="section-eyebrow">DISCUSS A PROJECT</p>
          <h2 id="projectModalTitle">Start a Co-Development Conversation</h2>
          <p className="modal-subtitle">
            {service
              ? `Tell us about your ${service} needs and our engineering leads will schedule a discovery call.`
              : "Share a few details and our engineering leads will schedule a discovery call."}
          </p>
          <LeadForm key={formKey} variant="modal" source="project-modal" defaultService={service} />
        </div>
      </dialog>
    </ProjectModalContext.Provider>
  );
}

type ButtonProps = {
  className?: string;
  service?: string;
  children: ReactNode;
};

export function DiscussProjectButton({ className = "btn btn-primary", service, children }: ButtonProps) {
  const { open } = useProjectModal();
  return (
    <button type="button" className={className} onClick={() => open({ service })} aria-haspopup="dialog">
      {children}
    </button>
  );
}
