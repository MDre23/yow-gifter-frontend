"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Compass,
  ClipboardList,
  MessageSquare,
  CalendarCheck,
  PlusCircle,
} from "lucide-react";
import { ApiError } from "@/services/api";
import { authService } from "@/services/auth.service";
import { formatImageUrl } from "@/services/donation.service";
import { useNotifications, useUiPreferences } from "@/providers";
import SantaHat from "@/components/ui/SantaHat";
import AccessibilityControls from "@/components/layout/AccessibilityControls";

export default function AppHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    location: string;
    avatarUrl?: string | null;
  }>({
    name: "Mon Compte",
    location: "Yaounde",
  });

  const pathname = usePathname();
  const router = useRouter();
  const { unreadMessages, unreadAppointments } = useNotifications();
  const { lang } = useUiPreferences();

  const labels =
    lang === "fr"
      ? {
          explore: "Explorer",
          profile: "Profil",
          messages: "Messages",
          appointments: "Rendez-vous",
          give: "Donner",
          giveItem: "Donner un objet",
        }
      : {
          explore: "Explore",
          profile: "Profile",
          messages: "Messages",
          appointments: "Appointments",
          give: "Give",
          giveItem: "Give an item",
        };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("yg_authenticated");
      const token = localStorage.getItem("yg_jwt");
      if (!isAuth || !token) {
        authService.logout();
        router.replace("/auth");
        return;
      }
      const storedName = localStorage.getItem("yg_username");
      if (storedName) setCurrentUser({ name: storedName, location: "Yaounde" });

      authService
        .getMe()
        .then((me) => {
          if (me)
            setCurrentUser({
              name: `${me.firstName} ${me.lastName ? me.lastName[0] + "." : ""}`,
              location: me.neighborhood || me.city || "Yaounde",
              avatarUrl: me.avatarUrl,
            });
        })
        .catch((err: unknown) => {
          if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
            authService.logout();
            router.replace("/auth");
          }
        });
    }
  }, [router]);

  const NavLinkWithBadge = ({
    href,
    label,
    Icon,
    badgeCount,
  }: {
    href: string;
    label: string;
    Icon: typeof Compass;
    badgeCount?: number;
  }) => {
    const active =
      pathname === href ||
      (href !== "/explorer" && pathname.startsWith(`${href}/`)) ||
      (href === "/explorer" && pathname.startsWith("/dons/"));

    return (
      <Link
        href={href}
        className={`h-full inline-flex items-center gap-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
          active
            ? "border-[#0A5C46] dark:border-[#10B981] text-[#111312] dark:text-[#F1F4F2]"
            : "border-transparent text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
        }`}
      >
        <Icon
          className={`w-4 h-4 ${
            active ? "text-[#0A5C46] dark:text-[#10B981]" : ""
          }`}
        />
        <span>{label}</span>
        {badgeCount !== undefined && badgeCount > 0 && (
          <span className="text-xs font-semibold text-[#0A5C46] dark:text-[#10B981]">
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 dark:bg-[#0B0E0D]/95 backdrop-blur-xl border-b border-[#E5E7E6] dark:border-[#262F2B]">
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/explorer" className="inline-flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-[10px] bg-[#EFF5F1] dark:bg-white p-1 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt="Logo Yow Gifter"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </span>
          <span className="relative font-heading font-bold text-[#111312] dark:text-[#F1F4F2] text-lg tracking-tight">
            Yow Gifter
            <SantaHat />
          </span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden lg:flex items-center gap-6 h-full justify-center">
          <NavLinkWithBadge href="/explorer" label={labels.explore} Icon={Compass} />
          <NavLinkWithBadge href="/profil" label={labels.profile} Icon={ClipboardList} />
          <NavLinkWithBadge
            href="/messages"
            label={labels.messages}
            Icon={MessageSquare}
            badgeCount={unreadMessages}
          />
          <NavLinkWithBadge
            href="/rendez-vous"
            label={labels.appointments}
            Icon={CalendarCheck}
            badgeCount={unreadAppointments}
          />
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2 shrink-0">
          <AccessibilityControls />

          <Link
            href="/donner"
            className="hidden md:inline-flex h-9 px-4 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] font-semibold text-sm transition-colors items-center gap-2 whitespace-nowrap ml-1"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{labels.give}</span>
          </Link>

          <Link
            href="/profil/modifier"
            aria-label={labels.profile}
            className="inline-flex items-center justify-center ml-1 hover:opacity-85 transition-opacity"
          >
            <div className="w-9 h-9 rounded-full bg-[#EFF5F1] dark:bg-[#0F1915] border border-[#E5E7E6] dark:border-[#262F2B] flex items-center justify-center text-[#0A5C46] dark:text-[#10B981] font-semibold text-xs overflow-hidden">
              {currentUser.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={formatImageUrl(currentUser.avatarUrl)}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : currentUser.name ? (
                currentUser.name.slice(0, 2).toUpperCase()
              ) : (
                "YG"
              )}
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className="hidden md:flex lg:hidden h-9 w-9 items-center justify-center rounded-[10px] text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu tablette */}
      {isOpen && (
        <div className="hidden md:block lg:hidden bg-[#FFFFFF] dark:bg-[#141917] border-t border-[#E5E7E6] dark:border-[#262F2B] px-4 py-3 space-y-1">
          <Link
            href="/explorer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
          >
            <Compass className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6]" />
            <span>{labels.explore}</span>
          </Link>
          <Link
            href="/profil"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
          >
            <ClipboardList className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6]" />
            <span>{labels.profile}</span>
          </Link>
          <Link
            href="/messages"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-between px-3 py-2.5 rounded-[12px] text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6]" />
              <span>{labels.messages}</span>
            </div>
            {unreadMessages > 0 && (
              <span className="px-2 py-0.5 rounded-[10px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] text-xs font-semibold">
                {unreadMessages}
              </span>
            )}
          </Link>
          <Link
            href="/rendez-vous"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-between px-3 py-2.5 rounded-[12px] text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
          >
            <div className="flex items-center gap-3">
              <CalendarCheck className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6]" />
              <span>{labels.appointments}</span>
            </div>
            {unreadAppointments > 0 && (
              <span className="px-2 py-0.5 rounded-[10px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] text-xs font-semibold">
                {unreadAppointments}
              </span>
            )}
          </Link>
          <div className="h-px bg-[#E5E7E6] dark:bg-[#262F2B] my-2" />
          <Link
            href="/donner"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B] text-sm font-semibold px-4 py-2.5 rounded-[12px]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{labels.giveItem}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
