// Re-exporting from modern config and hooks for backward-compatibility
export { app, auth, db, firebaseConfig } from "@/config/firebase";
export { currentUser, useAuth } from "@/hooks/useAuth";