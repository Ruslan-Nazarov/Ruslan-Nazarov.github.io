import test from 'node:test';
import assert from 'node:assert/strict';
import {allContent} from '../src/lib/content.mjs';
import {projectCatalog} from '../src/lib/project-catalog.mjs';

test('six thematic directions cover all projects without duplicates',()=>{
  const rows=allContent().projects;
  const {categories,prompts}=projectCatalog(rows);
  assert.equal(prompts.id,'useful-prompts');
  assert.equal(prompts.links[0].url,'https://github.com/Ruslan-Nazarov/useful_prompts');
  assert.deepEqual(categories.map(c=>c.id),[
    'personal-ai-infrastructure',
    'human-ai-interaction',
    'learning-scientific-discovery',
    'professional-workspaces',
    'creative-multimodal-interfaces',
    'ai-research-governance'
  ]);
  const listed=categories.flatMap(group=>group.rows).map(row=>row.id);
  assert.equal(new Set(listed).size,listed.length);
  assert.deepEqual(listed.slice().sort(),rows.filter(row=>row.id!==prompts.id).map(row=>row.id).sort());
  for(const required of ['worldlab-laboratory','school-of-discovery-heureka','comic-director','ai-hub','albert','serpilis','mathematical-parser','pai']){
    assert.ok(listed.includes(required),`Missing project in catalog: ${required}`);
  }
});

test('catalogue omits missing entries and keeps uncategorized applications in other',()=>{
  const rows=allContent().projects.filter(row=>!['papanda','reader','useful-prompts'].includes(row.id));
  const extra={id:'new-app'};
  const {categories,prompts}=projectCatalog([...rows,extra]);
  assert.equal(prompts,undefined);
  assert.deepEqual(categories.at(-1).rows,[extra]);
  assert.ok(categories.every(group=>group.rows.length>0));
});
