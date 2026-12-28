import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Sparkles, X } from 'lucide-react';
import {
  addUniqueSkill,
  removeSkillByName,
} from '../../utils/profileHelpers';

export interface SkillsInterestsCardProps {
  skills: string[];
  onChangeSkills: (nextSkills: string[]) => void;
}

export function SkillsInterestsCard({
  skills,
  onChangeSkills,
}: SkillsInterestsCardProps) {
  const [editing, setEditing] = useState(false);
  const [skillDraft, setSkillDraft] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAddSkill = (event: FormEvent) => {
    event.preventDefault();
    const result = addUniqueSkill(skills, skillDraft);
    if (result.error) {
      setError(result.error);
      return;
    }
    onChangeSkills(result.skills);
    setSkillDraft('');
    setError(null);
  };

  return (
    <section
      aria-labelledby="skills-interests-heading"
      className="rounded-[22px] border border-[#EDE3DC] bg-white px-5 sm:px-6 py-4.5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-[18px] w-[18px] text-[#F15A24]" aria-hidden="true" />
          <h2
            id="skills-interests-heading"
            className="text-[15.5px] sm:text-[16px] font-bold text-[#171717]"
          >
            Skills &amp; Interests
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing((prev) => !prev);
            setError(null);
          }}
          aria-label={editing ? 'Done editing skills and interests' : 'Edit skills and interests'}
          className="inline-flex h-8 items-center justify-center rounded-lg px-2 text-xs font-semibold text-[#F15A24] transition-colors hover:bg-[#FFF0E7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          {editing ? (
            <span>Done</span>
          ) : (
            <Pencil className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE3D0]/85 px-3 py-1 text-[11.5px] sm:text-[12px] font-semibold text-[#7C2D12]"
            >
              <span>{skill}</span>
              {editing ? (
                <button
                  type="button"
                  onClick={() => onChangeSkills(removeSkillByName(skills, skill))}
                  aria-label={`Remove ${skill}`}
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[#9A3412] hover:bg-[#F15A24] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-[#5F5A56]">
          No skills added yet. Click edit to tag topics you create polls about.
        </p>
      )}

      {editing ? (
        <form onSubmit={handleAddSkill} className="mt-3.5 pt-3 border-t border-[#F5EFEA]">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <label htmlFor="new-skill-input" className="sr-only">
              Add skill or interest
            </label>
            <input
              id="new-skill-input"
              type="text"
              value={skillDraft}
              onChange={(e) => {
                setSkillDraft(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Add skill (e.g. Go, Redis, Design Systems)"
              className="min-w-0 flex-1 rounded-full border border-[#E5D7CE] bg-[#FAF6F2] px-3.5 py-1.5 text-xs text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#F15A24] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-full bg-[#FF6012] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-105 cursor-pointer shrink-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Skill</span>
            </button>
          </div>
          {error ? (
            <p className="mt-1.5 text-[11px] font-medium text-[#DC2626]">{error}</p>
          ) : null}
        </form>
      ) : null}
    </section>
  );
}
