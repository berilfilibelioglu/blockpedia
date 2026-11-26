import { useCallback, useEffect } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SkyBackground from "./SkyBackground";
import ToastStack from "../ToastStack";
import WelcomeScreen from "../avatar/WelcomeScreen";
import { usePlayer } from "../../context/PlayerContext";

/** Shared frame of every page: sky, navbar, page content, footer, toasts and the welcome screen. */
export default function Layout() {
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { introSeen, creatorOpen, closeCreator, avatar } = usePlayer();

  // The welcome screen shows on the first visit, when the player edits the avatar,
  // or when the URL has ?intro=1 (handy for showing it again in a presentation).
  const forcedIntro = searchParams.get("intro") === "1";
  const showWelcome = creatorOpen || !introSeen || forcedIntro;

  const handleWelcomeDone = useCallback(
    (newAvatar) => {
      closeCreator(newAvatar);
      if (forcedIntro) {
        setSearchParams((current) => {
          const next = new URLSearchParams(current);
          next.delete("intro");
          return next;
        }, { replace: true });
      }
    },
    [closeCreator, forcedIntro, setSearchParams]
  );

  // Start each new page at the top
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <SkyBackground />
      <Navbar />
      {/* key={pathname} replays the fade-in animation on every page change */}
      <main key={pathname} className="page-enter mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      <ToastStack />
      {showWelcome && (
        <WelcomeScreen
          initialAvatar={creatorOpen ? avatar : null}
          startStep={creatorOpen ? "create" : "welcome"}
          onDone={handleWelcomeDone}
        />
      )}
    </div>
  );
}
