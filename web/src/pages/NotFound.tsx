import { Link } from "react-router-dom";
import { LostArt } from "../components/Art";
import { EmptyState } from "../components/EmptyState";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-50 dark:bg-paper-950">
      <EmptyState
        art={<LostArt className="h-40 w-auto" />}
        title="This page wandered off"
        description="The address you opened doesn't exist, or you may not have access to it."
        action={
          <Link to="/" className="btn-primary">
            Back to browser
          </Link>
        }
      />
    </div>
  );
}
