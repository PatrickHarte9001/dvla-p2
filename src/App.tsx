import { useMemo, useState } from 'react'
import './App.css'

type Hole = {
  holeNumber: number,
  par: number,
  distance: number
}

type Member = {
  memberNumber: number,
  name: string,
  handicap: number,
  recentScore: number
}

const holes: Hole[] = [
  {
    holeNumber: 1,
    par: 4,
    distance: 340
  },
  {
    holeNumber: 2,
    par: 3,
    distance: 250
  },
  {
    holeNumber: 3,
    par: 5,
    distance: 600
  },
  {
    holeNumber: 4,
    par: 3,
    distance: 210
  },
]

const members: Member[] = [
  {
    memberNumber: 1,
    name: "Jim Parr",
    handicap: 10,
    recentScore: 83
  },
  {
    memberNumber: 2,
    name: "John Rahm",
    handicap: 4,
    recentScore: 79
  },
  {
    memberNumber: 3,
    name: "Ernie Elseif",
    handicap: 18,
    recentScore: 88
  }
]

const getCourseAveragePar = (holes: Hole[]): number => {
  if (holes.length) {
    const totalPar = holes.reduce(
      (accumulator, hole) => {
        return accumulator + hole.par
      },
      0
    )
    return totalPar / holes.length
  } else {
    throw new Error("Cannot calculate par if number of holes = 0")
  }
}

const calculateTotalHoleDistance = (holes: Hole[]): number => {
  if (holes.length) {
    return holes.reduce(
      (accumulator, hole) => {
        return accumulator + hole.distance
      },
      0
    )
  } else {
    throw new Error("Cannot calculate par if number of holes = 0")
  }
}

const calculateAverageHoleDistance = (holes: Hole[]): number => {
  if (holes.length) {
    const totalDistance = holes.reduce(
      (accumulator, hole) => {
        return accumulator + hole.distance
      },
      0
    )
    return totalDistance / holes.length
  } else {
    throw new Error("Cannot calculate par if number of holes = 0")
  }
}

function App() {
  const [handicapLimit, setHandicapLimit] = useState<number>(0)
  const [averagePar] = useState(() => {return getCourseAveragePar(holes)})
  const [totalHoleDistance] = useState(() => {return calculateTotalHoleDistance(holes)})
  const [averageHoleDistance] = useState(() => {return calculateAverageHoleDistance(holes)})

  const findMembersWithHandicapBelow = (members: Member[], limit: number): Member[] => {
    const filterFn = (v: Member) => {
      return v.handicap < limit
    }

    return members.filter(filterFn)
  }

  const membersByScore = (members: Member[]): Member[] => {
    const sortFn = (a: Member, z: Member) => {
      return a.recentScore - z.recentScore
    }

    return members.sort(sortFn)
  }

  const membersByScoreIncludingHandicap = (members: Member[]): Member[] => {
    const sortFn = (a: Member, z: Member) => {
      return (a.recentScore - a.handicap) - (z.recentScore - z.handicap)
    }

    return members.sort(sortFn)
  }

  const filteredMembers = useMemo(
    () => {
      return findMembersWithHandicapBelow(members, handicapLimit)
    },
    [members, handicapLimit]
  )

  const membersOrderedByScore = useMemo(
    () => {
      return membersByScore(members)
    },
    [members]
  )

  const membersOrderedByScoreIncludingHandicap = useMemo(
    () => {
      return membersByScoreIncludingHandicap(members)
    },
    [members]
  )

  return (
    <>
      <section>
        <p>Average par: {averagePar}</p>
        <p>Total hole distance: {totalHoleDistance}</p>
        <p>Average hole distance: {averageHoleDistance}</p>
        <input
          type="number"
          min="0"
          value={handicapLimit}
          onChange={
            (e) => {
              setHandicapLimit(Number(e.currentTarget.value))
            }
          }
          />
          <br />
          <ul>
            {filteredMembers.map(
              (member) => {
                return (
                  <li>
                    {member.name}
                  </li>
                )
              }
            )}
          </ul>
          <ul>
            {membersOrderedByScore.map(
              (member) => {
                return (
                  <li>
                    {member.name}: {member.recentScore}
                  </li>
                )
              }
            )}
          </ul>
          <ul>
            {membersOrderedByScoreIncludingHandicap.map(
              (member) => {
                return (
                  <li>
                    {member.name}: {member.recentScore} (handicap {member.handicap})
                  </li>
                )
              }
            )}
          </ul>
      </section>
    </>
  )
}

export default App
