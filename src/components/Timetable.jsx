import { timings } from "../data/siteData";

export default function Timetable() {
  return (
    <table className="timetable">
      <tbody>
        {timings.map((t) => (
          <tr key={t.day}>
            <th scope="row">{t.day}</th>
            <td>
              {t.time}
              {t.time2 && <><br />{t.time2}</>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
