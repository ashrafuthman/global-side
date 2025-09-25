import React, { useEffect, useRef, useState } from "react";
import { type PatientExcerptCardProps } from "./types";
import type { Task } from "../../store";
import userSvg from "../../assets/user.svg";
import "./styles.scss";

const PatientExcerptCard: React.FC<PatientExcerptCardProps> = ({ task, onSaveDetails }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);

  const [localName, setLocalName] = useState(task?.name ?? "");
  const [localBirth, setLocalBirth] = useState(task?.ocrBirthdate ?? "");
  const [localSex, setLocalSex] = useState<Task["sex"]>(task?.sex);
  const [localAddress, setLocalAddress] = useState(task?.address ?? "");
  const [localPhone, setLocalPhone] = useState<string | undefined>("0711-7377 9999");

  const birthRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const addressRef = useRef<HTMLTextAreaElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLocalName(task?.name ?? "");
    setLocalBirth(task?.ocrBirthdate ?? "");
    setLocalSex(task?.sex ?? "");
    setLocalAddress(task?.address ?? "");
  }, [task?.id, task?.name, task?.ocrBirthdate, task?.sex, task?.address]);

  useEffect(() => {
    if (editing === "ocrBirthdate") birthRef.current?.focus();
    if (editing === "name") nameRef.current?.focus();
    if (editing === "address") addressRef.current?.focus();
    if (editing === "phone") phoneRef.current?.focus();
  }, [editing]);

  const validateBirth = (val: string) => !val || /^\d{2}\.\d{2}\.\d{4}$/.test(val);

  const saveField = (field: string) => {
    if (!task) return;

    switch (field) {
      case "name":
        onSaveDetails({ name: localName });
        break;
      case "ocrBirthdate":
        if (!validateBirth(localBirth)) return;
        onSaveDetails({ ocrBirthdate: localBirth });
        break;
      case "sex":
        onSaveDetails({
          sex:
            localSex === "male" || localSex === "female" || localSex === "other"
              ? localSex
              : undefined,
        });
        break;
      case "address":
        onSaveDetails({ address: localAddress });
        break;
      case "phone":
        onSaveDetails({
          notes: (task.notes ?? "") + (task.notes ? " | " : "") + `phone:${localPhone ?? ""}`,
        });
        break;
    }

    setEditing(null);
  };

  const cancelEdit = () => {
    setLocalName(task?.name ?? "");
    setLocalBirth(task?.ocrBirthdate ?? "");
    setLocalSex(task?.sex ?? "");
    setLocalAddress(task?.address ?? "");
    setEditing(null);
  };

  const onKeyDownCommon = (e: React.KeyboardEvent, field: string) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveField(field);
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  const EditButton = ({ field }: { field: string }) => (
    <button className="editButton" onClick={(ev) => { ev.stopPropagation(); setEditing(field); }} aria-label={`Edit ${field}`}>
      ✎
    </button>
  );

  return (
    <div className="patientExcerptCard">
      <div className="taskExcerptHeader">
        <p className="title">Excerpt from the patient file</p>
        <p className="contract">contract {task.contractNumber}</p>
      </div>

      <div className="taskCard">
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div className="userIcon">
              <img src={userSvg} alt="User" />
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 500, margin: 0, color: "#0074E8" }}>Insured person</p>
              <div className="hoverable" onMouseEnter={() => setHovered("name")} onMouseLeave={() => setHovered(null)}>
                {!editing || editing !== "name" ? (
                  <>
                    <p style={{ fontSize: 16, margin: 0, color: "#0074E8" }}>{task.name}</p>
                    {hovered === "name" && <EditButton field="name" />}
                  </>
                ) : (
                  <input
                    ref={nameRef}
                    value={localName}
                    onChange={(e) => setLocalName(e.target.value)}
                    onKeyDown={(e) => onKeyDownCommon(e, "name")}
                    onBlur={() => saveField("name")}
                  />
                )}
              </div>
            </div>
          </div>

          <div>
            <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Status</p>
            <p style={{ fontSize: 16, margin: 0, textTransform: "capitalize" }}>{task.status}</p>
          </div>
        </div>

        <div className="row">
          {["sex", "ocrBirthdate", "contract"].map((field) => {
            switch (field) {
              case "sex":
                return (
                  <div className="field" key={field} onMouseEnter={() => setHovered(field)} onMouseLeave={() => setHovered(null)}>
                    <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Sex</p>
                    {!editing || editing !== "sex" ? (
                      <div className="hoverable">
                        <p style={{ fontSize: 16, margin: 0 }}>{task.sex ?? "-"}</p>
                        {hovered === "sex" && <EditButton field="sex" />}
                      </div>
                    ) : (
                      <select value={localSex} onChange={(e) => setLocalSex(e.target.value)} onBlur={() => saveField("sex")}>
                        <option value="">—</option>
                        <option value="female">female</option>
                        <option value="male">male</option>
                        <option value="other">other</option>
                      </select>
                    )}
                  </div>
                );

              case "ocrBirthdate":
                return (
                  <div className="field" key={field} onMouseEnter={() => setHovered(field)} onMouseLeave={() => setHovered(null)}>
                    <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Birthdate</p>
                    {!editing || editing !== "ocrBirthdate" ? (
                      <div className="hoverable">
                        <p style={{ fontSize: 16, margin: 0 }}>{task.ocrBirthdate ?? "-"}</p>
                        {hovered === "ocrBirthdate" && <EditButton field="ocrBirthdate" />}
                      </div>
                    ) : (
                      <input
                        ref={birthRef}
                        value={localBirth}
                        placeholder="DD.MM.YYYY"
                        onChange={(e) => setLocalBirth(e.target.value)}
                        onKeyDown={(e) => onKeyDownCommon(e, "ocrBirthdate")}
                        onBlur={() => saveField("ocrBirthdate")}
                      />
                    )}
                  </div>
                );

              case "contract":
                return (
                  <div className="field" key={field}>
                    <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Contract</p>
                    <p style={{ fontSize: 16, margin: 0 }}>{task.contractNumber}</p>
                  </div>
                );

              default:
                return null;
            }
          })}
        </div>

        <div className="hoverable" onMouseEnter={() => setHovered("phone")} onMouseLeave={() => setHovered(null)} style={{ width: "100%", padding: "17px 0" }}>
          <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Telephone number</p>
          {!editing || editing !== "phone" ? (
            <div className="hoverable">
              <p style={{ fontSize: 16, margin: 0 }}>{localPhone}</p>
              {hovered === "phone" && <EditButton field="phone" />}
            </div>
          ) : (
            <input
              ref={phoneRef}
              value={localPhone}
              onChange={(e) => setLocalPhone(e.target.value)}
              onKeyDown={(e) => onKeyDownCommon(e, "phone")}
              onBlur={() => saveField("phone")}
            />
          )}
        </div>

        <div onMouseEnter={() => setHovered("address")} onMouseLeave={() => setHovered(null)}>
          <p style={{ fontSize: 14, margin: 0, color: "#808080" }}>Address</p>
          {!editing || editing !== "address" ? (
            <div className="hoverable">
              <p style={{ fontSize: 16, margin: 0 }}>{task.address ?? "-"}</p>
              {hovered === "address" && <EditButton field="address" />}
            </div>
          ) : (
            <textarea
              ref={addressRef}
              value={localAddress}
              onChange={(e) => setLocalAddress(e.target.value)}
              onKeyDown={(e) => onKeyDownCommon(e, "address")}
              onBlur={() => saveField("address")}
              rows={2}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientExcerptCard;
