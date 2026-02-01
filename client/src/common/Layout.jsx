import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { TabMenu } from "primereact/tabmenu";

const Layout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const items = [
        { label: "Home", icon: "pi pi-home", to: "/" },
        { label: "Posts", icon: "pi pi-book", to: "/post" },
        { label: "ToDos", icon: "pi pi-list-check", to: "/todo" },
        { label: "Users", icon: "pi pi-users", to: "/user" },
    ];

    // זיהוי הלשונית הפעילה על פי הנתיב הנוכחי
    const activeIndex = items.findIndex(item => item.to === location.pathname);

    return (
        <div className="card">
            <TabMenu 
                model={items} 
                activeIndex={activeIndex !== -1 ? activeIndex : 0} 
                onTabChange={(e) => navigate(items[e.index].to)} 
            />
            {location.pathname === "/" && <h1>welcome to our website</h1>}
            <Outlet /> 
            {/* created by shoshana */}
        </div>
    );
};

export default Layout



// / import { Outlet } from "react-router-dom";
// import { Link } from 'react-router-dom';
// import { TabMenu } from 'primereact/tabmenu';
// const Layout = () => {
//     const items = [
//         { label: 'Posts', icon: 'pi pi-book', to: '/post'},
//         { label: 'ToDos', icon: 'pi pi-list-check' , to: '/user'},
//         { label: 'Users', icon: 'pi pi-users', to: '/todo' },
//     ];
//     return (
//         <div className="card">
//             <TabMenu>
//                 {items.map((item, index) => (
//                     <Link key={index} to={item.to}>
//                         <button className="p-button p-button-text">
//                             <i className={item.icon}></i> {item.label}
//                         </button>
//                     </Link>
//                 ))}
//             </TabMenu>
            
//         </div>
//     )
//     }

// export default Layout;


    // return (<div>
    //     <header>       <nav>
    //         <Link className="postlink" to="/post">Post</Link>
    //         <Link className="userlink" to="/user">User</Link>
    //         <Link className="todolink" to="/todo">Todo</Link>
    //     </nav> </header>
    //     <main>
    //         <Outlet />
    //     </main>
    //     <footer>footer</footer>
    // </div>)