export default function TermsPrivacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 prose prose-stone dark:prose-invert">
      <h1 className="text-4xl font-serif font-bold mb-8 dark:text-white">Terms & Privacy</h1>
      
      <section className="mb-12">
        <h2 className="text-2xl font-serif font-bold mb-4 dark:text-white">Terms of Service</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          By using the Godly Women Platform, you agree to treat all members with respect and grace. 
          We reserve the right to remove content that is hateful, discriminatory, or otherwise violates our community standards.
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          Users are responsible for the content they post and the interactions they have with other members.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-serif font-bold mb-4 dark:text-white">Privacy Policy</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Your privacy is important to us. We collect minimal data necessary to provide our services, 
          including your email and display name. We do not sell your personal information to third parties.
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          We use Firebase for authentication and secure data storage. By using our platform, you consent to our data practices.
        </p>
      </section>
    </div>
  );
}
