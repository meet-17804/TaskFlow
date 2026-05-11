import {
  Bell,
  Lock,
  Moon,
  User2,
} from "lucide-react";

function Settings() {

  return (

    <div className="space-y-8">

      {/* PAGE HEADER */}

      <div>

        <p className="
          text-sm text-gray-500 mb-2
        ">
          Preferences
        </p>

        <h1 className="
          text-4xl font-bold
          tracking-tight text-gray-900
        ">
          Settings
        </h1>

        <p className="
          text-gray-500 mt-3
          max-w-2xl
        ">
          Manage your account,
          notifications,
          and workspace preferences.
        </p>

      </div>


      {/* SETTINGS GRID */}

      <div className="
        grid grid-cols-1
        xl:grid-cols-2
        gap-6
      ">

        {/* PROFILE */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            flex items-center gap-4
            mb-6
          ">

            <div className="
              w-12 h-12
              rounded-2xl
              bg-gray-100
              flex items-center justify-center
            ">
              <User2
                size={22}
                className="text-gray-700"
              />
            </div>

            <div>

              <h2 className="
                text-xl font-semibold
                text-gray-900
              ">
                Profile
              </h2>

              <p className="
                text-sm text-gray-500
              ">
                Manage your account details.
              </p>

            </div>

          </div>


          <div className="space-y-5">

            <div>

              <label className="
                block text-sm font-medium
                text-gray-700 mb-2
              ">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Meet Patel"
                className="
                  w-full
                  border border-gray-200
                  rounded-2xl
                  px-4 py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-gray-900
                "
              />

            </div>


            <div>

              <label className="
                block text-sm font-medium
                text-gray-700 mb-2
              ">
                Email Address
              </label>

              <input
                type="email"
                placeholder="meet@example.com"
                className="
                  w-full
                  border border-gray-200
                  rounded-2xl
                  px-4 py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-gray-900
                "
              />

            </div>


            <button className="
              bg-gray-900
              hover:bg-black
              text-white
              px-5 py-3
              rounded-2xl
              font-medium
              transition-all
            ">
              Save Changes
            </button>

          </div>

        </div>


        {/* SECURITY */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            flex items-center gap-4
            mb-6
          ">

            <div className="
              w-12 h-12
              rounded-2xl
              bg-red-100
              flex items-center justify-center
            ">
              <Lock
                size={22}
                className="text-red-600"
              />
            </div>

            <div>

              <h2 className="
                text-xl font-semibold
                text-gray-900
              ">
                Security
              </h2>

              <p className="
                text-sm text-gray-500
              ">
                Update password and account security.
              </p>

            </div>

          </div>


          <div className="space-y-5">

            <div>

              <label className="
                block text-sm font-medium
                text-gray-700 mb-2
              ">
                Current Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                className="
                  w-full
                  border border-gray-200
                  rounded-2xl
                  px-4 py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-gray-900
                "
              />

            </div>


            <div>

              <label className="
                block text-sm font-medium
                text-gray-700 mb-2
              ">
                New Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                className="
                  w-full
                  border border-gray-200
                  rounded-2xl
                  px-4 py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-gray-900
                "
              />

            </div>


            <button className="
              bg-red-600
              hover:bg-red-700
              text-white
              px-5 py-3
              rounded-2xl
              font-medium
              transition-all
            ">
              Update Password
            </button>

          </div>

        </div>


        {/* NOTIFICATIONS */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            flex items-center gap-4
            mb-6
          ">

            <div className="
              w-12 h-12
              rounded-2xl
              bg-yellow-100
              flex items-center justify-center
            ">
              <Bell
                size={22}
                className="text-yellow-600"
              />
            </div>

            <div>

              <h2 className="
                text-xl font-semibold
                text-gray-900
              ">
                Notifications
              </h2>

              <p className="
                text-sm text-gray-500
              ">
                Manage reminders and alerts.
              </p>

            </div>

          </div>


          <div className="space-y-5">

            <div className="
              flex items-center justify-between
              p-4 border border-gray-200
              rounded-2xl
            ">

              <div>

                <h3 className="
                  font-medium text-gray-900
                ">
                  Email Notifications
                </h3>

                <p className="
                  text-sm text-gray-500 mt-1
                ">
                  Receive updates via email.
                </p>

              </div>

              <input type="checkbox" />

            </div>


            <div className="
              flex items-center justify-between
              p-4 border border-gray-200
              rounded-2xl
            ">

              <div>

                <h3 className="
                  font-medium text-gray-900
                ">
                  Due Date Alerts
                </h3>

                <p className="
                  text-sm text-gray-500 mt-1
                ">
                  Reminders for upcoming tasks.
                </p>

              </div>

              <input type="checkbox" />

            </div>

          </div>

        </div>


        {/* APPEARANCE */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            flex items-center gap-4
            mb-6
          ">

            <div className="
              w-12 h-12
              rounded-2xl
              bg-indigo-100
              flex items-center justify-center
            ">
              <Moon
                size={22}
                className="text-indigo-600"
              />
            </div>

            <div>

              <h2 className="
                text-xl font-semibold
                text-gray-900
              ">
                Appearance
              </h2>

              <p className="
                text-sm text-gray-500
              ">
                Customize your workspace theme.
              </p>

            </div>

          </div>


          <div className="
            p-4 border border-gray-200
            rounded-2xl
            flex items-center justify-between
          ">

            <div>

              <h3 className="
                font-medium text-gray-900
              ">
                Dark Mode
              </h3>

              <p className="
                text-sm text-gray-500 mt-1
              ">
                Enable dark appearance mode.
              </p>

            </div>

            <input type="checkbox" />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;