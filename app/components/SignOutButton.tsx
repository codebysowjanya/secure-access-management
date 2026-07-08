"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);
    const supabase = createClient();

    await supabase.auth.signOut();

    router.push("/sign-in");
    router.refresh();
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleSignOut}
      disabled={loading}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 via-red-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(239,68,68,0.28)] transition-all duration-200 hover:shadow-[0_16px_35px_rgba(239,68,68,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
          />
          Signing out...
        </>
      ) : (
        <>
          <LogOut size={18} />
          Sign Out
        </>
      )}
    </motion.button>
  );
}