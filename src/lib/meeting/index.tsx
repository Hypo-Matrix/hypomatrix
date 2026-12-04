"use client";

import { CALENDLY_LINK } from "@/config/env";
import { MEETING_MODAL_KEY } from "@/config/keys";
import { useQueryRouter } from "@/hooks/use-query-router";
import { useSearchParams } from "next/navigation";
import { PopupModal } from "react-calendly";

/** The Calendly pop-up, opened by any link to "?book_meeting=true". */
const MeetingModal = () => {
  const searchParams = useSearchParams();
  const queryRouter = useQueryRouter();
  const open = searchParams.get(MEETING_MODAL_KEY) === "true";

  if (typeof document === "undefined" || !CALENDLY_LINK) return null;

  return (
    <PopupModal
      url={CALENDLY_LINK}
      rootElement={document.body}
      open={open}
      onModalClose={() =>
        queryRouter.replace({ [MEETING_MODAL_KEY]: undefined })
      }
      pageSettings={{
        backgroundColor: "100e0e",
        textColor: "fdfff0",
        primaryColor: "3e81fe",
      }}
    />
  );
};

export default MeetingModal;
