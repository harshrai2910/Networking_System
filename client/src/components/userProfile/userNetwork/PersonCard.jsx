import { FaUniversity, FaUserFriends, FaUserPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const PersonCard = ({ user, onConnect }) => {
  if (!user) return null;
  const {
    _id,
    firstName,
    lastName,
    headline,
    clgName,
    skills = [],
    profile,
    username,
  } = user;
  const fullName = `${firstName} ${lastName}`;
  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() ||
    `${username?.[0] ?? ""}`;

  return (
    <article className="border border-slate-200 rounded-xl bg-white shadow-sm p-4 flex flex-col gap-3">
      <Link to={`/profile/${_id}`} className="flex items-start gap-4">
        {profile ? (
          <img
            src={profile}
            alt={fullName}
            className="h-20 w-20 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="h-20 w-20 shrink-0 rounded-full bg-blue-100 text-blue-600 text-xl font-semibold flex items-center justify-center">
            {initials}
          </div>
        )}

        <div className="min-w-0 flex flex-col gap-1">
          <h3 className="text-lg font-bold text-slate-900 truncate">
            {fullName && username}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">{headline}</p>
          {clgName && (
            <p className="flex items-center gap-2 text-sm text-slate-600 truncate">
              <FaUniversity className="shrink-0" /> {clgName}
            </p>
          )}
        </div>
      </Link>

      {/* {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600"
            >
              {skill}
            </span>
          ))}
        </div>
      )} */}
    </article>
  );
};

export default PersonCard;
