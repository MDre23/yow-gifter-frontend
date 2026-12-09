"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, Eye, Database, UserCheck, ShieldAlert } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useUiPreferences } from "@/providers";

export default function PolitiqueConfidentialitePage() {
  const { lang } = useUiPreferences();

  const t =
    lang === "fr"
      ? {
          back: "Retour",
          title: "Politique de confidentialité",
          subtitle: "Dernière mise à jour : Décembre 2026",
          intro: "Chez Yow Gifter, le respect de votre vie privée est essentiel. Cette page vous explique simplement quelles informations nous demandons, pourquoi nous en avons besoin et comment nous les protégeons (dans le respect du RGPD et des lois en vigueur sur la protection des données).",
          toc: "Sommaire",
          sections: [
            { id: "collecte", title: "1. Ce que nous collectons", icon: Database },
            { id: "utilisation", title: "2. Comment nous utilisons vos infos", icon: Eye },
            { id: "partage", title: "3. Ce que les autres membres voient", icon: UserCheck },
            { id: "securite", title: "4. Sécurité et prévention des arnaques", icon: ShieldAlert },
            { id: "droits", title: "5. Vos droits sur vos données", icon: ShieldCheck },
            { id: "cookies", title: "6. Cookies et stockage sur votre appareil", icon: Lock },
          ],
          content: {
            collecte: {
              title: "1. Ce que nous collectons",
              introText: "À l'inscription, nous ne demandons que le strict minimum pour faire tourner la plateforme :",
              list: [
                "Votre pseudonyme et votre tranche d'âge ;",
                "Votre adresse e-mail ;",
                "Votre numéro de téléphone (pour sécuriser les échanges et les remises en main propre)."
              ],
              outroText: "Côté localisation : nous enregistrons uniquement votre ville et votre quartier. Nous ne vous demandons jamais votre adresse exacte et nous n'utilisons pas le GPS de votre téléphone pour vous suivre."
            },
            utilisation: {
              title: "2. Comment nous utilisons vos infos",
              introText: "Vos données servent uniquement à faire fonctionner Yow Gifter au quotidien :",
              list: [
                "Mettre en relation les donateurs et les bénéficiaires ;",
                "Organiser vos rendez-vous et sécuriser vos discussions sur la messagerie ;",
                "Vous alerter (notifications) lorsqu'un don vous concerne."
              ],
              outroText: "Notre engagement : nous ne vendons, ne louons et ne partageons jamais vos informations personnelles à des fins publicitaires ou commerciales."
            },
            partage: {
              title: "3. Ce que les autres membres voient",
              introText: "",
              list: [
                "En public sur la plateforme : les autres utilisateurs voient uniquement votre pseudo, votre photo (avatar) et votre quartier. C'est ce qui permet d'organiser des dons près de chez vous.",
                "En privé : votre numéro de téléphone et le lieu précis du rendez-vous ne sont communiqués qu'à la personne avec qui vous avez validé un don (une fois votre tour arrivé dans la liste d'attente)."
              ],
              outroText: ""
            },
            securite: {
              title: "4. Sécurité et prévention des arnaques",
              introText: "",
              list: [
                "Protection technique : tous vos échanges avec notre site sont chiffrés (HTTPS) et vos mots de passe sont cryptés. Personne chez Yow Gifter ne peut les lire.",
                "Remise sécurisée : nous utilisons des outils comme le QR Code de validation pour confirmer que le don a bien été remis.",
                "Vigilance arnaques : Yow Gifter est 100 % gratuit. Si un utilisateur vous demande de l'argent (frais de livraison, réservation, caution...), il s'agit d'une arnaque. Ne payez rien et signalez le profil immédiatement."
              ],
              outroText: ""
            },
            droits: {
              title: "5. Vos droits sur vos données",
              introText: "Vous gardez le contrôle total sur vos informations personnelles (accès, modification, suppression) :",
              list: [
                "Modifier : mettez à jour vos infos à tout moment dans la section « Modifier le profil ».",
                "Supprimer : vous pouvez effacer définitivement votre compte et toutes vos données en un clic depuis les paramètres de votre compte."
              ],
              outroText: ""
            },
            cookies: {
              title: "6. Cookies et stockage sur votre appareil",
              introText: "",
              list: [],
              outroText: "Nous n'utilisons aucun cookie publicitaire pour vous pister sur internet. Nous utilisons simplement la mémoire locale de votre navigateur (localStorage) pour retenir vos préférences d'affichage (mode sombre, langue) et vous éviter d'avoir à vous reconnecter à chaque visite. Vous pouvez effacer ces données à tout moment en vidant le cache de votre navigateur."
            }
          },
          contact: "Pour toute question relative à vos données personnelles, vous pouvez contacter notre équipe à l'adresse :"
        }
      : {
          back: "Back",
          title: "Privacy Policy",
          subtitle: "Last updated: December 2026",
          intro: "At Yow Gifter, respecting your privacy is essential. This page simply explains what information we ask for, why we need it, and how we protect it (in compliance with GDPR and applicable data protection laws).",
          toc: "Table of Contents",
          sections: [
            { id: "collecte", title: "1. What we collect", icon: Database },
            { id: "utilisation", title: "2. How we use your info", icon: Eye },
            { id: "partage", title: "3. What other members see", icon: UserCheck },
            { id: "securite", title: "4. Security and scam prevention", icon: ShieldAlert },
            { id: "droits", title: "5. Your rights over your data", icon: ShieldCheck },
            { id: "cookies", title: "6. Cookies and storage on your device", icon: Lock },
          ],
          content: {
            collecte: {
              title: "1. What we collect",
              introText: "At registration, we only ask for the strict minimum to run the platform:",
              list: [
                "Your username and age range;",
                "Your email address;",
                "Your phone number (to secure exchanges and handovers)."
              ],
              outroText: "Location: we only record your city and neighborhood. We never ask for your exact address and do not use your phone's GPS to track you."
            },
            utilisation: {
              title: "2. How we use your info",
              introText: "Your data is used solely to operate Yow Gifter on a daily basis:",
              list: [
                "Connect donors and beneficiaries;",
                "Organize your appointments and secure your chat discussions;",
                "Alert you (notifications) when a donation concerns you."
              ],
              outroText: "Our commitment: we never sell, rent, or share your personal information for advertising or commercial purposes."
            },
            partage: {
              title: "3. What other members see",
              introText: "",
              list: [
                "Publicly on the platform: other users only see your username, photo (avatar), and neighborhood. This allows organizing donations near you.",
                "Privately: your phone number and the exact meeting location are only shared with the person you have validated a donation with (once your turn arrives in the waiting list)."
              ],
              outroText: ""
            },
            securite: {
              title: "4. Security and scam prevention",
              introText: "",
              list: [
                "Technical protection: all your exchanges with our site are encrypted (HTTPS) and your passwords are hashed. No one at Yow Gifter can read them.",
                "Secure handover: we use tools like the validation QR Code to confirm the donation was properly delivered.",
                "Scam vigilance: Yow Gifter is 100% free. If a user asks you for money (delivery fees, reservation, deposit...), it is a scam. Do not pay anything and report the profile immediately."
              ],
              outroText: ""
            },
            droits: {
              title: "5. Your rights over your data",
              introText: "You keep full control over your personal information (access, modification, deletion):",
              list: [
                "Modify: update your info at any time in the \"Edit Profile\" section.",
                "Delete: you can permanently delete your account and all your data in one click from your account settings."
              ],
              outroText: ""
            },
            cookies: {
              title: "6. Cookies and storage on your device",
              introText: "",
              list: [],
              outroText: "We do not use any advertising cookies to track you on the internet. We simply use your browser's local memory (localStorage) to remember your display preferences (dark mode, language) and save you from having to log in on every visit. You can erase this data at any time by clearing your browser cache."
            }
          },
          contact: "For any questions regarding your personal data, you can contact our team at:"
        };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2]">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Bouton Retour & Titre */}
          <div className="mb-10 max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#0A5C46] dark:hover:text-[#10B981] transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
              {t.title}
            </h1>
            <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6]">
              {t.subtitle}
            </p>
            <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#EFF5F1] dark:bg-[#0F1915] border border-[#E5E7E6] dark:border-[#262F2B]">
              <p className="text-sm sm:text-base leading-relaxed text-[#0A5C46] dark:text-[#10B981]">
                {t.intro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Sommaire (Sticky sur Desktop) */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-24 rounded-[20px] bg-white dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] p-6 shadow-sm">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A615E] dark:text-[#A1ABA6] mb-4">
                  {t.toc}
                </h2>
                <nav className="space-y-1">
                  {t.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#FAFAFA] dark:hover:bg-[#1B221F] transition-colors"
                    >
                      <section.icon className="w-4 h-4 text-[#10B981] shrink-0" />
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Contenu de la politique */}
            <div className="lg:col-span-8 space-y-12">
              {t.sections.map((section) => {
                const content = t.content[section.id as keyof typeof t.content];
                return (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="text-xl sm:text-2xl font-bold mb-4 text-[#111312] dark:text-[#F1F4F2]">
                      {content.title}
                    </h2>
                    <div className="space-y-4 text-sm sm:text-base text-[#5A615E] dark:text-[#A1ABA6] leading-relaxed">
                      {content.introText && <p>{content.introText}</p>}
                      
                      {content.list && content.list.length > 0 && (
                        <ul className="list-none space-y-2.5 my-4 pl-1">
                          {content.list.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-2 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {content.outroText && <p>{content.outroText}</p>}
                    </div>
                  </section>
                );
              })}

              
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}