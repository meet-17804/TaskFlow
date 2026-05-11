function Header() {
return (
<header className="
 h-20
 bg-white
 border-b border-gray-200
 px-8
12
 flex items-center justify-between
 ">
<div>
<h2 className="
 text-xl font-semibold text-gray-900
 ">
Welcome back
</h2>
<p className="
 text-sm text-gray-500
 ">
Manage your productivity efficiently.
</p>
</div>
<div className="flex items-center gap-4">
<div className="
 w-10 h-10 rounded-full
 bg-gray-900 text-white
 flex items-center justify-center
 font-semibold
 ">
M
</div>
</div>
</header>
);
}
export default Header;