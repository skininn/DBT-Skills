
const skillData = {

    achtsamkeit: {
        title: "🌿 Achtsamkeit",
        description:
            "Achtsamkeit bedeutet, den Moment bewusst wahrzunehmen. " +
            "Dabei geht es darum, Gedanken, Gefühle und körperliche " +
            "Empfindungen zu beobachten, ohne sie sofort zu bewerten.",

        skills: [
            "Beobachten: Wahrnehmen, was gerade geschieht.",
            "Beschreiben: Erlebnisse mit Worten benennen.",
            "Teilnehmen: Sich vollständig auf den Moment einlassen.",
            "Nicht bewerten: Erfahrungen annehmen, ohne sie in gut oder schlecht einzuteilen."
        ]
    },

    stresstoleranz: {
        title: "🌊 Stresstoleranz",
        description:
            "Stresstoleranz hilft dabei, schwierige Situationen " +
            "und intensive Gefühle auszuhalten, ohne impulsiv zu handeln.",

        skills: [
            "STOP: Innehalten, bevor du handelst.",
            "Ablenkung: Die Aufmerksamkeit vorübergehend umlenken.",
            "Selbstberuhigung: Die Sinne gezielt einsetzen.",
            "Akzeptanz: Unveränderbare Situationen anerkennen."
        ]
    },

    emotionsregulation: {
        title: "💗 Emotionsregulation",
        description:
            "Emotionsregulation bedeutet, Gefühle besser zu verstehen, " +
            "ihre Auslöser zu erkennen und bewusster mit ihnen umzugehen.",

        skills: [
            "Gefühle identifizieren und benennen.",
            "Emotionale Auslöser erkennen.",
            "Positive Erlebnisse bewusst fördern.",
            "Körperliche und emotionale Grundbedürfnisse beachten."
        ]
    },

    beziehungen: {
        title: "🤝 Zwischenmenschliche Fertigkeiten",
        description:
            "Dieser Bereich unterstützt dabei, eigene Bedürfnisse " +
            "zu kommunizieren, Grenzen zu setzen und Beziehungen " +
            "respektvoll zu gestalten.",

        skills: [
            "Eigene Wünsche klar formulieren.",
            "Nein sagen und Grenzen setzen.",
            "Aktiv zuhören.",
            "Konflikte respektvoll lösen."
        ]
    }
};


function showSkill(skillName) {

    const skill = skillData[skillName];

    if (!skill) return;

    const detail = document.getElementById("skill-detail");

    detail.innerHTML = `
        <h3>${skill.title}</h3>

        <p>${skill.description}</p>

        <h4>Wichtige Fähigkeiten:</h4>

        <ul>
            ${skill.skills.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;

    detail.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
