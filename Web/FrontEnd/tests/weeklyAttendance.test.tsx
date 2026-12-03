import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import WeeklyAttendanceReport from "../src/components/WeeklyAttendanceReport";
import type { AttendanceRecord } from "../src/api/attendance/attendance";

const record: AttendanceRecord = {
  id_asistencia: 5, id_usuario: 7, id_sucursal: 3, fecha: "2026-12-03",
  hora_entrada: "07:29", horas_faltadas: 4, categoria: "personalizada",
};
const render = (observacion?: string | null) => renderToStaticMarkup(
  <WeeklyAttendanceReport records={[{ ...record, observacion }]} startDate="2026-11-30" endDate="2026-12-06" canEdit onEdit={() => {}} />,
);

test("weekly report keeps entry time and shows the custom penalty and editing action", () => {
  const html = render();
  assert.match(html, /07:29/);
  assert.match(html, /4 horas faltadas/);
  assert.match(html, /title="Penalización personalizada"/);
  assert.match(html, /Editar/);
  assert.doesNotMatch(html, /Puntual/);
});

test("observations eye appears only for a nonempty observation", () => {
  for (const empty of [undefined, null, "", "  \n "]) {
    assert.doesNotMatch(render(empty), /aria-label="Ver observaciones/);
  }
  assert.match(render("Salida anticipada a la 1"), /aria-label="Ver observaciones del 03\/12\/2026"/);
});
