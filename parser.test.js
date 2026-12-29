const test = require('node:test');
const assert = require('node:assert/strict');

global.window = global;
global.localStorage = { getItem: () => null, setItem: () => {} };
require('./parser.js');
const parser = global.PersonaParser;

test('preserves text on section heading lines', () => {
    const sections = parser.splitResumeSections(['Summary: A developer', 'SKILLS: Python, Java', 'Projects - Demo app', 'Education', 'BSc']);
    assert.equal(sections.summary, 'A developer\n');
    assert.equal(sections.skills, 'Python, Java\n');
    assert.equal(sections.projects, 'Demo app\n');
    assert.equal(sections.education, 'BSc\n');

});

test('retains standalone and repeated sections', () => {
    const sections = parser.splitResumeSections(['Skills', 'JavaScript', 'Projects', 'Demo', 'Skills', 'Python']);
    assert.equal(sections.skills, 'JavaScript\nPython\n');
    assert.equal(sections.projects, 'Demo\n');

});