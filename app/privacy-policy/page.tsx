export default function AboutPage() {
  return (
    <section className="bg-white text-black dark:bg-[#101828] dark:text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-6">
          This Privacy Policy describes how Remotedev Limited ("Oystr", "we", "us", or "our") collects, uses, and shares your personal information when you use our mobile application (the "App"). By using the App, you agree to the collection and use of information in accordance with this Privacy Policy.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">1. Information We Collect</h2>

        <h3 className="text-xl font-medium mb-2">1.1 Information You Provide:</h3>
        <p className="mb-4">When you create an account, we may collect personal information such as your name, email address, profile picture, location, and age.</p>

        <h3 className="text-xl font-medium mb-2">1.2 User Content:</h3>
        <p className="mb-4">We collect content that you create, post, or share on the App, including reviews, photos, and saved preferences for food and experiences.</p>

        <h3 className="text-xl font-medium mb-2">1.3 Usage Information:</h3>
        <p className="mb-4">We collect information about how you use the App, such as the features you access, the content you view, your interactions with businesses and other users, and your search queries.</p>

        <h3 className="text-xl font-medium mb-2">1.4 Device Information:</h3>
        <p className="mb-4">We may collect information about your mobile device, including the device type, operating system, and unique device identifiers.</p>

        <h3 className="text-xl font-medium mb-2">1.5 Location Information:</h3>
        <p className="mb-4">With your consent, we may collect precise location information from your mobile device when you use certain features of the App, such as discovering nearby food and experiences.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">2. How We Use Your Information</h2>
        <h3 className="text-xl font-medium mb-2">2.1 We use the information we collect to:</h3>
        <ul className="list-disc list-inside mb-4 space-y-2">
          <li>Provide and improve the App and its features, including personalized recommendations.</li>
          <li>Customize your experience on the App.</li>
          <li>Communicate with you about your account and the App.</li>
          <li>Analyze usage trends and preferences.</li>
          <li>Enforce our Terms and policies.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">3. Information Sharing</h2>
        <h3 className="text-xl font-medium mb-2">3.1 We may share your information with third parties for the following purposes:</h3>
        <ul className="list-disc list-inside mb-4 space-y-2">
          <li>With service providers who help us operate the App and provide related services (e.g., hosting, analytics).</li>
          <li>With businesses listed on Oystr when you interact with them through the App (e.g., making a reservation or inquiry).</li>
          <li>With your consent or at your direction.</li>
          <li>In response to legal requests or obligations.</li>
          <li>In connection with a merger, acquisition, or sale of assets.</li>
        </ul>

        <h3 className="text-xl font-medium mb-2">3.2</h3>
        <p className="mb-4">We may also share aggregated or de-identified information that cannot reasonably be used to identify you.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">4. Data Retention</h2>
        <p className="mb-4">We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">5. Your Choices</h2>
        <p className="mb-4">You may update or delete your account information at any time by accessing your account settings within the App.</p>
        <p className="mb-4">You may also opt out of certain data collection and sharing practices, such as location tracking, by adjusting your device settings or by contacting us directly.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">6. Children's Privacy</h2>
        <p className="mb-4">Oystr acknowledges the importance of protecting the privacy of children. The App is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.</p>
        <p className="mb-4">If we become aware that we have inadvertently collected personal information from a child under 13 without verifiable parental consent, we will take steps to delete such information as soon as possible.</p>
        <p className="mb-4">
          If you believe that we have collected personal information from a child under 13 without parental consent or if you have any questions or concerns about our practices regarding children's privacy, please contact us at <a href="mailto:info@oystrapp.com" className="underline hover:font-bold">info@oystrapp.com</a>.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">7. Security</h2>
        <p className="mb-4">We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">8. Changes to This Privacy Policy</h2>
        <p className="mb-4">We reserve the right to update or change this Privacy Policy at any time. We will notify you of any changes by posting the new Privacy Policy on this page. Changes are effective immediately upon posting.</p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">9. Contact Us</h2>
        <p className="mb-4">
          If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@oystrapp.com" className="underline hover:font-bold">info@oystrapp.com</a>. For developer-related inquiries, contact <a href="mailto:aleem@oystrapp.com" className="underline hover:font-bold">aleem@oystrapp.com</a>.
        </p>
        <p className="mb-4">Our registered address is Flat 16 Clive House, 18 Queens Road, Weybridge KT13 9XE.</p>

        <p className="text-sm text-gray-500 mt-8 dark:text-gray-400">This Privacy Policy was last updated on 21 July 2025.</p>
      </div>
    </section>
  );
}
