import React from 'react'
import AccountSection from './AccountSection.jsx'

const HeaderCard = ({ userEmail, userProfile, setUserEmail, setUserProfile, setUserAccessToken, googleOAuthConfigured }) => {
  return (
    <section className="google-form-card overflow-hidden">
      <div className="google-form-header" />
      <div className="p-6 sm:p-8">
        <div className="space-y-4">
          <div>
            <p className="text-[28px] sm:text-[32px] font-normal text-[#202124]">Interns details: NavaDhiti</p>
            <p className="mt-2 small-muted">Please fill the details with caps, clear picture upload</p>
          </div>

          <div className="bg-transparent">
            <AccountSection
              userEmail={userEmail}
              userProfile={userProfile}
              setUserEmail={setUserEmail}
              setUserProfile={setUserProfile}
              setUserAccessToken={setUserAccessToken}
              googleOAuthConfigured={googleOAuthConfigured}
            />
          </div>

          <p className="text-[14px] text-[#ed2a2a]">* Indicates required question</p>
        </div>
      </div>
    </section>
  )
}

export default HeaderCard
