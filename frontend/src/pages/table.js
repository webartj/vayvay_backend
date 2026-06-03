import { useState } from "react";
import { Search, Filter, MoreVertical, Edit, Eye, Clock } from "lucide-react";
// import { ImageWithFallback } from "../../public/images/default-movie-poster.jpg";
import styles from "../styles/UserManagement.module.css";
import RootLayout from "../component/layout/Layout";

const usersData = [
    {
        id: 1,
        name: "Sarah Johnson",
        email: "sarah.j@email.com",
        uniqueId: "USR-24563",
        avatar:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
        coins: 2450,
        plan: "VIP",
        joinDate: "Jan 15, 2026",
        isBlocked: false,
    },
    {
        id: 2,
        name: "Michael Chen",
        email: "m.chen@email.com",
        uniqueId: "USR-24562",
        avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
        coins: 1820,
        plan: "Free",
        joinDate: "Jan 14, 2026",
        isBlocked: false,
    },
    {
        id: 3,
        name: "Emma Rodriguez",
        email: "emma.r@email.com",
        uniqueId: "USR-24561",
        avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
        coins: 3200,
        plan: "VIP",
        joinDate: "Jan 13, 2026",
        isBlocked: false,
    },
];

const UserManagement = () => {
    const [users, setUsers] = useState(usersData);

    const toggleBlock = (userId) => {
        setUsers(
            users.map((user) =>
                user.id === userId
                    ? { ...user, isBlocked: !user.isBlocked }
                    : user
            )
        );
    };

    return (

        <div className="userPage">
            <div className={styles.container}>
                {/* Filter */}
                {/* <div className={styles.filterCard}>
        <div className={styles.filterRow}>
          <div className={styles.searchWrapper}>
            <Search
              size={16}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9CA3AF",
              }}
            />
            <input
              type="text"
              placeholder="Search users..."
              className={styles.searchInput}
            />
          </div>
          <button className={styles.filterButton}>
            <Filter size={16} />
            Filter
          </button>
        </div>
      </div> */}

                {/* Table */}
                <div className={styles.tableCard}>
                    <table className={styles.table}>
                        <thead className={styles.thead}>
                            <tr>
                                <th className={styles.th}>User</th>
                                <th className={styles.th}>Unique ID</th>
                                <th className={styles.th}>Coins</th>
                                <th className={styles.th}>Plan</th>
                                <th className={styles.th}>Join Date</th>
                                <th className={styles.th}>Status</th>
                                <th className={styles.th}>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className={styles.tr}>
                                    <td className={styles.td}>
                                        <div className={styles.userCell}>
                                            <img
                                                src={user.avatar}
                                                alt={user.name}
                                                className={styles.avatar}
                                            />
                                            <div>
                                                <p className={styles.userName}>{user.name}</p>
                                                <p className={styles.userEmail}>{user.email}</p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className={styles.td}>{user.uniqueId}</td>

                                    <td className={styles.td}>
                                        {user.coins.toLocaleString()}
                                    </td>

                                    <td className={styles.td}>
                                        <span
                                            className={
                                                user.plan === "VIP"
                                                    ? styles.badgeVip
                                                    : styles.badgeFree
                                            }
                                        >
                                            {user.plan}
                                        </span>
                                    </td>

                                    <td className={styles.td}>{user.joinDate}</td>

                                    <td className={styles.td}>
                                        <div
                                            onClick={() => toggleBlock(user.id)}
                                            className={`${styles.toggle} ${user.isBlocked
                                                    ? styles.toggleInactive
                                                    : styles.toggleActive
                                                }`}
                                        >
                                            <div
                                                className={`${styles.toggleCircle} ${user.isBlocked
                                                        ? styles.circleInactive
                                                        : styles.circleActive
                                                    }`}
                                            />
                                        </div>
                                    </td>

                                    <td className={styles.td}>
                                        <div className={styles.actionGroup}>
                                            <button className={styles.iconButton}>
                                                <Eye size={16} />
                                            </button>
                                            <button className={styles.iconButton}>
                                                <Edit size={16} />
                                            </button>
                                            <button className={styles.iconButton}>
                                                <Clock size={16} />
                                            </button>
                                            <button className={styles.iconButton}>
                                                <MoreVertical size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className={styles.pagination}>
                        <p>Showing 1 to 8 of 24,563 users</p>
                        <div>
                            <button className={styles.pageButton}>Previous</button>
                            <button className={`${styles.pageButton} ${styles.pageActive}`}>
                                1
                            </button>
                            <button className={styles.pageButton}>2</button>
                            <button className={styles.pageButton}>3</button>
                            <button className={styles.pageButton}>Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};



UserManagement.getLayout = (page) => <RootLayout>{page}</RootLayout>;

export default UserManagement;