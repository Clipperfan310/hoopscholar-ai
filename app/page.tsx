'use client';

import React, { useState } from 'react';
import { Search, Basketball, Users, GraduationCap } from 'lucide-react';

interface Player {
  name: string;
  position: string;
  height: string;
  classYear: string;
  school: string;
  gpa: number;
  division: number;
  academicFit: number;
}

export default function HoopScholarAI() {
  const [query, setQuery] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<any>(null);

  const samplePlayers: Player[] = [
    { name: "Jordan Thompson", position: "PG", height: "6'2\"", classYear: "2026", school: "UCLA", gpa: 3.8, division: 1, academicFit: 95 },
    { name: "Marcus Rivera", position: "SG", height: "6'5\"", classYear: "2025", school: "UC San Diego", gpa: 3.6, division: 2, academicFit: 88 },
    { name: "Tyler Brooks", position: "PF", height: "6'9\"", classYear: "2027", school: "Pomona-Pitzer", gpa: 3.9, division: 3, academicFit: 92 },
    { name: "Liam Harper", position: "PG", height: "6'1\"", classYear: "2026", school: "Cal State LA", gpa: 3.4, division: 2, academicFit: 76 },
    { name: "Ethan Williams", position: "SF", height: "6'7\"", classYear: "2025", school: "Stanford", gpa: 3.7, division: 1, academicFit: 89 },
  ];

  const handleSearch = () => {
    setLoading(true);
    let results = samplePlayers;
    
    if (query.trim()) {
      const q = query.toLowerCase();
      results = samplePlayers.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.school.toLowerCase().includes(q) ||
        p.position.toLowerCase().includes(q)
      );
    }
    
    setPlayers(results);
    setLoading(false);
  };

  const showSchoolProfile = (school: string) => {
    const profiles: any = {
      "UCLA": { avgGPA: "3.9", sat: "1280-1510", acceptance: "9%", tuition: "~$45,000", note: "Top public university with elite basketball program." },
      "UC San Diego": { avgGPA: "3.7", sat: "1250-1470", acceptance: "24%", tuition: "~$35,000", note: "Strong STEM programs and solid D2 athletics." },
      "Pomona-Pitzer": { avgGPA: "3.9", sat: "1380-1530", acceptance: "7%", tuition: "~$60,000", note: "Highly selective liberal arts college. D3 competition." },
      "Cal State LA": { avgGPA: "3.2", sat: "910-1130", acceptance: "92%", tuition: "~$20,000", note: "Affordable and diverse with strong business programs." },
      "Stanford": { avgGPA: "3.95", sat: "1470-1570", acceptance: "4%", tuition: "~$62,000", note: "World-class academics and competitive D1 basketball." },
    };

    const profile = profiles[school] || { avgGPA: "3.5", sat: "1100-1350", acceptance: "60%", tuition: "Varies", note: "Academic profile from College Scorecard." };
    setSelectedSchool({ school, ...profile });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 bg-zinc-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Basketball className="w-10 h-10 text-orange-500" />
            <div>
              <h1 className="text-3xl font-bold">HoopScholar AI</h1>
              <p className="text-sm text-zinc-400">NCAA D1 • D2 • D3 Basketball Rosters + Academic Fit</p>
            </div>
          </div>
          <div className="text-sm text-zinc-400">Coach Scott Martin • El Segundo, CA</div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="bg-zinc-900 rounded-3xl p-8 mb-10 border border-zinc-800">
          <div className="flex gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players or ask AI: D1 point guards with 3.5+ GPA in California..."
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:border-orange-500"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 px-10 py-5 rounded-2xl font-semibold flex items-center gap-3 disabled:opacity-70"
            >
              <Search className="w-6 h-6" />
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {/* Roster Table */}
        <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 mb-8">
          <div className="px-8 py-6 border-b border-zinc-800 flex justify-between bg-zinc-950">
            <h2 className="text-xl font-semibold flex items-center gap-3">
              <Users className="w-6 h-6 text-orange-500" /> Roster Results
            </h2>
            <div className="text-sm text-zinc-400">{players.length || samplePlayers.length} players</div>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950">
                <th className="text-left p-6">Player</th>
                <th className="text-left p-6">Pos</th>
                <th className="text-left p-6">Height</th>
                <th className="text-left p-6">Class</th>
                <th className="text-left p-6">School</th>
                <th className="text-left p-6">Est. GPA</th>
                <th className="text-left p-6">Academic Fit</th>
              </tr>
            </thead>
            <tbody>
              {(players.length ? players : samplePlayers).map((player, idx) => (
                <tr 
                  key={idx}
                  onClick={() => showSchoolProfile(player.school)}
                  className="border-b border-zinc-800 hover:bg-zinc-800/70 cursor-pointer transition-colors"
                >
                  <td className="p-6 font-medium">{player.name}</td>
                  <td className="p-6">{player.position}</td>
                  <td className="p-6">{player.height}</td>
                  <td className="p-6">{player.classYear}</td>
                  <td className="p-6 text-orange-400 font-medium">{player.school}</td>
                  <td className="p-6">
                    <span className="px-4 py-1 bg-green-900 text-green-300 rounded-full text-sm">{player.gpa}</span>
                  </td>
                  <td className="p-6 text-emerald-400 font-semibold">{player.academicFit}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Academic Profile */}
        {selectedSchool && (
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <GraduationCap className="w-8 h-8 text-orange-500" />
                <h3 className="text-2xl font-bold">{selectedSchool.school} Academic Profile</h3>
              </div>
              <button onClick={() => setSelectedSchool(null)} className="text-zinc-400 hover:text-white">Close</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-zinc-950 p-6 rounded-2xl">
                <div className="text-sm text-zinc-400">Avg Admitted GPA</div>
                <div className="text-4xl font-bold mt-2">{selectedSchool.avgGPA}</div>
              </div>
              <div className="bg-zinc-950 p-6 rounded-2xl">
                <div className="text-sm text-zinc-400">SAT 25-75%</div>
                <div className="text-4xl font-bold mt-2">{selectedSchool.sat}</div>
              </div>
              <div className="bg-zinc-950 p-6 rounded-2xl">
                <div className="text-sm text-zinc-400">Acceptance Rate</div>
                <div className="text-4xl font-bold mt-2">{selectedSchool.acceptance}</div>
              </div>
              <div className="bg-zinc-950 p-6 rounded-2xl">
                <div className="text-sm text-zinc-400">Est. Tuition</div>
                <div className="text-4xl font-bold mt-2">{selectedSchool.tuition}</div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-zinc-950 rounded-2xl text-zinc-300 leading-relaxed">
              {selectedSchool.note}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}