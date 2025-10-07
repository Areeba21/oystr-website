"use client";

import React, { useState, useRef, useEffect } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How do I create an Oystr account?",
    answer:
      "To create an account, download the Oystr app from your device's app store. Open the app and follow the on-screen prompts to sign up using your email address or a linked social media account.",
  },
  {
    question: "How do I search for food and experiences?",
    answer:
      "Use the search bar at the top of the main screen to enter keywords like cuisine type, restaurant name, or activity. You can also browse by categories or use location filters to find places near you.",
  },
  {
    question: "My location services aren't working. What should I do?",
    answer:
      "Ensure that location services are enabled for the Oystr app in your device's settings. Sometimes, simply restarting your device or the app can resolve minor issues. If the problem persists, try reinstalling the app.",
  },
  {
    question: "How can I leave a review or add photos?",
    answer:
      "After visiting a place, navigate to its profile page in the Oystr app. You'll find an option to 'Write a Review' or 'Add Photos.' Share your experience and help others discover great spots!",
  },
  {
    question: "I forgot my password. How can I reset it?",
    answer:
      "On the login screen, tap 'Forgot Password?' Enter your registered email address, and we'll send you instructions on how to reset your password.",
  },
  {
    question: "How do I delete my Oystr account?",
    answer:
      "You can delete your account from within the app settings. Go to your profile, then 'Settings,' and look for the 'Delete Account' option. Please note that deleting your account is irreversible.",
  },
  {
    question: "The app is crashing or not loading correctly. What should I do?",
    answer:
      "First, ensure your app is updated to the latest version. Try clearing the app's cache (via device settings) or reinstalling the app. If the issue continues, please contact our support team with details about your device and the problem.",
  },
];

const FAQItemComponent = ({
  faq,
  isOpen,
  onClick,
}: {
  faq: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="border border-gray-300 dark:border-gray-600 rounded-xl bg-[#101828] text-white dark:bg-[#1f2a37] overflow-hidden transition-all duration-300">
      <button
        onClick={onClick}
        className="w-full text-left px-5 py-4 font-medium text-lg flex justify-between items-center focus:outline-none transition-colors"
      >
        <span>{faq.question}</span>
        <span
          className={`inline-block transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>
      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className="transition-[max-height] duration-500 ease-in-out overflow-hidden"
      >
        <div
          className={`px-5 pb-4 text-white dark:text-gray-300 transition-opacity duration-300 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          {faq.answer}
        </div>
      </div>
    </div>
  );
};

const CollapsibleFAQs = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <FAQItemComponent
          key={index}
          faq={faq}
          isOpen={openIndex === index}
          onClick={() => toggleFAQ(index)}
        />
      ))}
    </div>
  );
};

const Support = () => {
  return (
    <main className="dark:bg-[#0f172a] text-[#101828] bg-white dark:text-white min-h-screen py-10 px-4 md:px-20">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Oystr App Support Centre
      </h1>

      <div className="max-w-4xl mx-auto space-y-10">
        <section>
          <p>
            Welcome to the Oystr Support Centre! We're here to help you get the
            most out of your food and experience discovery journey in UK cities.
            Below you'll find answers to common questions, troubleshooting tips,
            and ways to get in touch with our team.
          </p>
          <p>
            Before contacting us, please check our Frequently Asked Questions
            section below – your answer might already be there!
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
          <CollapsibleFAQs />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Still Need Help? Contact Us!</h2>
          <p>
            If you can't find the answer to your question in our FAQs or are
            experiencing a specific issue, our support team is ready to assist
            you.
          </p>
          <div className="space-y-2 mt-4">
            <div>
              <h3 className="font-semibold">Email Support:</h3>
              <p>
                For general inquiries, technical support, or feedback, please
                email us at:
              </p>
              <a href="mailto:info@oystrapp.com" className="text-[#101828] hover:font-bold underline">
                info@oystrapp.com
              </a>
            </div>
            <div>
              <h3 className="font-semibold">Developer Inquiries:</h3>
              <p>
                For developer-specific questions or partnerships, please contact:
              </p>
              <a href="mailto:aleem@oystrapp.com" className="text-[#101828] hover:font-bold underline">
                aleem@oystrapp.com
              </a>
            </div>
            <div>
              <h3 className="font-semibold">Registered Address:</h3>
              <p>Remotedev Limited</p>
              <p>Flat 16 Clive House, 18 Queens Road, Weybridge KT13 9XE, UK</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Terms of Service & Privacy Policy</h2>
          <p>
            For detailed information on how you can use Oystr and how we handle
            your data, please refer to our full policies:
          </p>
          <ul className="list-disc ml-5">
            <li>
              <a href="/privacy-policy" target="_blank" className="text-[#101828] dark:text-white hover:font-bold">
                Privacy Policy
              </a>
            </li>
          </ul>
        </section>

        <footer className="text-center text-sm text-gray-500 mt-10">
          <p>&copy; 2025 Remotedev Limited. All rights reserved.</p>
          <p>Last updated: 21 July 2025</p>
        </footer>
      </div>
    </main>
  );
};

export default Support;
