// import ProvingGroundSection from '@/components/ProvingGroundSection';
import Link from 'next/link'
import ProvingGroundSection from '@/components/ui/ProvingGroundSection'

export default function Home() {
  return (
    <div>
      <ProvingGroundSection title="Why Founders Take This Training">
        <p>
          As a founder, you are entrusted with your charity&rsquo;s passwords, email, donor records,
          and website. This training, our &ldquo;proving ground,&rdquo; teaches the tools that keep
          them safe and help your team work together.
        </p>
        <p>
          Plan to work through it at your own pace while we set up your charity&rsquo;s services. It
          is not part of the application, and it does not hold up your website.
        </p>
        <p>
          Here to volunteer instead? You can start today.{' '}
          <Link href="/volunteer/" className="text-blue-600 underline">
            See how to volunteer
          </Link>
          .
        </p>
      </ProvingGroundSection>

      <ProvingGroundSection title="A Note on Time Estimates: Focus on Mastery, Not Speed">
        <p>
          The time estimates provided for each module are not deadlines; they are guides for deep
          and meaningful learning. The goal of this training is not to finish as quickly as
          possible, but to achieve a genuine understanding of the concepts and tools.
        </p>
        <p>
          We strongly encourage you to use the full time allotted for each section. This is your
          opportunity to explore the provided resources, experiment with the tools, and use your AI
          assistants to clarify any terms or concepts you are unfamiliar with. Rushing through the
          material will only create knowledge gaps that will hinder your effectiveness later on.
          View this as a dedicated investment in your skills—the more thoroughly you learn now, the
          better protected your charity will be.
        </p>
      </ProvingGroundSection>

      <ProvingGroundSection
        title="Training Plan Summary
"
      >
        <p>
          This Core Competencies training is comprised of 7 modules. The total estimated time for
          completion is between 33 and 46 hours. Please use the links below to navigate to each
          section.
        </p>
        <ul className="text-[#444] list-none p-0 m-0">
          <li>
            <a href="#module1" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 1:</span> LastPass - Our Security Standard
            </a>{' '}
            (1 - 2 Hours)
          </li>
          <li>
            <a href="#module2" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 2:</span> Introduction to AI Assistants
            </a>{' '}
            (2 - 4 Hours)
          </li>
          <li>
            <a href="#module3" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 3:</span> AB-900 Microsoft 365 Copilot and Agent
              Administration Fundamentals
            </a>{' '}
            (12 - 16 Hours)
          </li>
          <li>
            <a href="#module4" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 4:</span> MS-700 Teams Administration Fundamentals
            </a>{' '}
            (8 - 12 Hours)
          </li>
          <li>
            <a href="#module5" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 5:</span> Microsoft OneDrive - Our Shared File
              System
            </a>{' '}
            (2 Hours)
          </li>
          <li>
            <a href="#module6" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 6:</span> Microsoft Planner - Task Management in
              Teams
            </a>{' '}
            (2 Hours)
          </li>
          <li>
            <a href="#module7" className="text-blue-600 leading-[28px] underline">
              <span className="font-[700]">Module 7:</span> Microsoft 365 Apps Quick Start
            </a>{' '}
            (6 - 8 Hours)
          </li>
        </ul>
      </ProvingGroundSection>
    </div>
  )
}
