
import React, { useState } from 'react';

interface Student {
  rollNo: string;
  name: string;
  branch: 'CSE' | 'ISE';
  cgpa: number;
}

const STUDENTS: Student[] = [
  { rollNo: '101', name: 'Ananya Sharma', branch: 'CSE', cgpa: 9.4 },
  { rollNo: '102', name: 'Riya Nair', branch: 'ISE', cgpa: 9.1 },
  { rollNo: '103', name: 'Arjun Rao', branch: 'CSE', cgpa: 8.8 },
  { rollNo: '104', name: 'Meera Joshi', branch: 'ISE', cgpa: 9.6 }
];

export const Mod02_StudentWorkspace: React.FC = () => {

  // Selected student ID (null means show directory)
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Branch filter
  const [branch, setBranch] = useState<'All' | 'CSE' | 'ISE'>('All');

  // Current URL
  const currentUrl = selectedId
    ? `/students/${selectedId}`
    : branch === 'All'
      ? '/students'
      : `/students?branch=${branch}`;

  // Filter students
  const filteredStudents = STUDENTS.filter((student) =>
    branch === 'All' || student.branch === branch
  );

  // Find selected student
  const selectedStudent = selectedId
    ? STUDENTS.find((student) => student.rollNo === selectedId)
    : null;

  const buttonStyle = (active: boolean): React.CSSProperties => ({
    padding: '10px 20px',
    borderRadius: '9px',
    border: active ? '1px solid #245c43' : '1px solid #d9dfd6',
    background: active ? '#245c43' : '#ffffff',
    color: active ? '#ffffff' : '#34483c',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: '13px'
  });

  return (
    <div style={{
      background: '#f4f5ee',
      padding: '25px',
      borderRadius: '18px',
      minHeight: '550px',
      fontFamily: 'Arial, sans-serif',
      color: '#263b30'
    }}>

      {/* HEADER */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <div style={{
            fontSize: '11px',
            letterSpacing: '3px',
            color: '#6d846f',
            fontWeight: 800
          }}>
            CAMPUS CONNECT
          </div>

          <h1 style={{
            fontSize: '27px',
            margin: '8px 0',
            color: '#245c43'
          }}>
            Student Directory.
          </h1>

          <p style={{ color: '#718074', fontSize: '13px' }}>
            Discover the people behind the campus.
          </p>
        </div>

        <div style={{
          background: '#e2eadf',
          borderRadius: '12px',
          padding: '12px 17px',
          color: '#245c43',
          fontSize: '12px',
          fontWeight: 700
        }}>
          ✦ SJBIT STUDENT PORTAL
        </div>
      </div>

      {/* ADDRESS BAR */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #dce3d8',
        borderRadius: '9px',
        padding: '12px 15px',
        marginTop: '20px',
        fontFamily: 'monospace',
        fontSize: '13px',
        color: '#52715b'
      }}>
        🔒 campus.app{currentUrl}
      </div>

      {/* WRONG ROLL NUMBER TEST */}
      <div style={{ marginTop: '15px', textAlign: 'right' }}>
        <button
          onClick={() => setSelectedId('999')}
          style={{
            background: '#fff0e9',
            color: '#b54730',
            border: '1px solid #f2c5b7',
            borderRadius: '8px',
            padding: '10px 14px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ⚠ Test Wrong Roll No (999)
        </button>
      </div>

      {/* LIST PAGE */}
      {selectedId === null && (
        <div style={{ marginTop: '25px' }}>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '21px' }}>
                Meet Our Students
              </h2>
              <p style={{ color: '#778477', fontSize: '13px' }}>
                Explore students by department.
              </p>
            </div>

            <div style={{
              background: '#e2eadf',
              padding: '9px 14px',
              borderRadius: '9px',
              color: '#245c43',
              fontSize: '12px',
              fontWeight: 700
            }}>
              {filteredStudents.length} STUDENTS
            </div>
          </div>

          {/* FILTER BUTTONS */}
          <div style={{
            display: 'flex',
            gap: '9px',
            flexWrap: 'wrap',
            margin: '20px 0'
          }}>
            {(['All', 'CSE', 'ISE'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setBranch(item)}
                style={buttonStyle(branch === item)}
              >
                {item === 'All' ? '✦ All Students' : item}
              </button>
            ))}
          </div>

          {/* STUDENT CARDS */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '15px'
          }}>
            {filteredStudents.map((student, index) => (
              <div
                key={student.rollNo}
                onClick={() => setSelectedId(student.rollNo)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #dce3d8',
                  borderRadius: '14px',
                  padding: '19px',
                  cursor: 'pointer',
                  transition: '0.2s'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: index % 2 === 0 ? '#e1ebdf' : '#f4e9d9',
                  color: '#245c43',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontWeight: 800,
                  fontSize: '19px'
                }}>
                  {student.name.charAt(0)}
                </div>

                <h3 style={{ margin: '15px 0 5px' }}>
                  {student.name}
                </h3>

                <p style={{
                  fontSize: '12px',
                  color: '#788578',
                  margin: '5px 0'
                }}>
                  Roll No: {student.rollNo}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '15px'
                }}>
                  <span style={{
                    background: '#e5eee3',
                    color: '#245c43',
                    padding: '6px 10px',
                    borderRadius: '7px',
                    fontSize: '11px',
                    fontWeight: 800
                  }}>
                    {student.branch}
                  </span>

                  <span style={{
                    fontWeight: 800,
                    color: '#b47a32',
                    fontSize: '13px'
                  }}>
                    ★ {student.cgpa}
                  </span>
                </div>

                <p style={{
                  fontSize: '12px',
                  color: '#52715b',
                  marginBottom: 0,
                  marginTop: '15px'
                }}>
                  View Profile →
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SHARED STUDENT DETAIL PAGE */}
      {selectedId !== null && selectedStudent && (
        <div style={{
          background: '#ffffff',
          borderRadius: '15px',
          padding: '25px',
          marginTop: '25px',
          border: '1px solid #dce3d8'
        }}>
          <div style={{
            background: '#e5eee3',
            color: '#245c43',
            display: 'inline-block',
            padding: '7px 12px',
            borderRadius: '7px',
            fontSize: '11px',
            fontWeight: 800
          }}>
            STUDENT PROFILE
          </div>

          <div style={{
            fontSize: '55px',
            marginTop: '20px'
          }}>
            👩‍🎓
          </div>

          <h2 style={{ color: '#245c43' }}>
            {selectedStudent.name}
          </h2>

          <p>Roll Number: {selectedStudent.rollNo}</p>
          <p>Department: {selectedStudent.branch}</p>
          <p>Academic CGPA: ⭐ {selectedStudent.cgpa}</p>

          <p style={{
            color: '#849084',
            fontSize: '12px',
            marginTop: '20px'
          }}>
            Shared Detail Page · Reading rollNo = {selectedId}
          </p>

          <button
            onClick={() => setSelectedId(null)}
            style={{
              ...buttonStyle(true),
              marginTop: '15px'
            }}
          >
            ← Back to Directory
          </button>
        </div>
      )}

      {/* NOT FOUND PAGE */}
      {selectedId !== null && !selectedStudent && (
        <div style={{
          marginTop: '25px',
          background: '#fff0e9',
          border: '1px solid #f2c5b7',
          borderRadius: '15px',
          padding: '30px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px' }}>🔍</div>

          <h2 style={{ color: '#b54730' }}>
            Student Not Found!
          </h2>

          <p style={{ color: '#8f5546', fontSize: '14px' }}>
            No student exists with Roll Number {selectedId}.
          </p>

          <button
            onClick={() => setSelectedId(null)}
            style={{
              ...buttonStyle(true),
              marginTop: '12px'
            }}
          >
            ← Return to Directory
          </button>
        </div>
      )}

      {/* FOOTER */}
      <div style={{
        textAlign: 'center',
        color: '#819080',
        fontSize: '11px',
        marginTop: '30px',
        letterSpacing: '1px'
      }}>
        CAMPUS CONNECT · CONNECTING STUDENTS ✦
      </div>

    </div>
  );
};
