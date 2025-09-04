import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline';
import logo from '../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { navLinks } from '../constants/data';
function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  const navigate = useNavigate();

  const openLoginForm = () => {
    navigate("/user/login");
  };

  const openSignUpForm = () => {
    navigate("/user/signup");
  };

  return (
    <Disclosure
      as="nav"
      className="sticky bg-[#1e1e1e] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10 w-full top-0 h-20 border-2 border-bottom-[#2d2d2d] lg:gap-50 z-50"
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between top-2">
          <div className="absolute inset-y-0 left-0 flex items-center lg:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch md:justify-center lg:justify-between ">
            <div className="flex shrink-0 items-center gap-2">
              <p className='text-white font-bold text-2xl'
              >Streamify</p>
              <img
                alt="Your Company"
                src={logo}
                className="h-8 w-auto"
              />
            </div>
            <div className="hidden lg:ml-6 lg:flex items-center">
              <div className="flex space-x-4">
                {navLinks.map((item) => (
                  <li key={item.name} className='list-none'>
                    <Link
                      to={item.path}
                      aria-current={item.current ? 'page' : undefined}
                      className={classNames(
                        item.current ? 'bg-gray-950/50 text-[#e5e7eb]' : 'text-gray-300 hover:bg-white/5 hover:text-[#60a5fa]',
                        'rounded-md px-3 py-2 text-md font-medium',
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 gap-3">
            <button
              type="button"
              className="relative rounded-md p-1 text-white hover:bg-[#1d4ed8] bg-[#2563eb] px-4 hidden sm:block"
              onClick={openLoginForm}
            >
              Login
            </button>

            <button
              type="button"
              className="relative rounded-md p-1 text-white hover:bg-[#1d4ed8] bg-[#2563eb] px-4 hidden sm:block"
              onClick={openSignUpForm}
            >
              Sign Up
            </button>

            {/* Profile dropdown */}
            <Menu as="div" className="relative">
              <MenuButton className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                <span className="absolute -inset-1.5" />
                <span className="sr-only">Open user menu</span>
                <img
                  alt=""
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                />
              </MenuButton>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-gray-800 py-1 outline -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <MenuItem>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-300 data-focus:bg-white/5 data-focus:outline-hidden"
                  >
                    Your profile
                  </a>
                </MenuItem>
                <MenuItem>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-300 data-focus:bg-white/5 data-focus:outline-hidden"
                  >
                    Settings
                  </a>
                </MenuItem>
                <MenuItem>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-300 data-focus:bg-white/5 data-focus:outline-hidden"
                  >
                    Sign out
                  </a>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
      </div>

      <DisclosurePanel className="lg:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3 bg-[#1e1e1e]">
          {navLinks.map((item) => (
            <DisclosureButton
              key={item.name}
              as={Link}
              to={item.path}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current ? 'bg-gray-950/50 text-[#e5e7eb]' : 'text-gray-300 hover:bg-white/5 hover:text-[#60a5fa]',
                'block rounded-md px-3 py-2 text-base font-medium',
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
          <div className='flex items-center gap-4'>
            <button
              type="button"
              className="relative rounded-md p-1 text-white hover:bg-indigo-700 bg-indigo-500 px-4 block sm:hidden"
              onClick={openLoginForm}
            >
              Login
            </button>

            <button
              type="button"
              className="relative rounded-md p-1 text-white hover:bg-indigo-700 bg-indigo-500 px-4 block sm:hidden"
              onClick={openSignUpForm}
            >
              Sign Up
            </button>
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}
