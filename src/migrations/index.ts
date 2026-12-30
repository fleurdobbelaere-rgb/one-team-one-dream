import * as migration_20260928_082604_initial from './20260928_082604_initial';
import * as migration_20260928_151841_content_model from './20260928_151841_content_model';
import * as migration_20261004_165222_site_facts from './20261004_165222_site_facts';
import * as migration_20261004_173034_latest_end from './20261004_173034_latest_end';
import * as migration_20261004_205526_booking_request_id from './20261004_205526_booking_request_id';
import * as migration_20261004_222941_members_area from './20261004_222941_members_area';
import * as migration_20261221_190659_remove_example from './20261221_190659_remove_example';
import * as migration_20261222_123124_court_fields from './20261222_123124_court_fields';
import * as migration_20261222_131005_add_facilities from './20261222_131005_add_facilities';
import * as migration_20261222_133213_court_facilities from './20261222_133213_court_facilities';
import * as migration_20261222_164602_racket_rental from './20261222_164602_racket_rental';
import * as migration_20261230_230501 from './20261230_230501';

export const migrations = [
  {
    up: migration_20260928_082604_initial.up,
    down: migration_20260928_082604_initial.down,
    name: '20260928_082604_initial',
  },
  {
    up: migration_20260928_151841_content_model.up,
    down: migration_20260928_151841_content_model.down,
    name: '20260928_151841_content_model',
  },
  {
    up: migration_20261004_165222_site_facts.up,
    down: migration_20261004_165222_site_facts.down,
    name: '20261004_165222_site_facts',
  },
  {
    up: migration_20261004_173034_latest_end.up,
    down: migration_20261004_173034_latest_end.down,
    name: '20261004_173034_latest_end',
  },
  {
    up: migration_20261004_205526_booking_request_id.up,
    down: migration_20261004_205526_booking_request_id.down,
    name: '20261004_205526_booking_request_id',
  },
  {
    up: migration_20261004_222941_members_area.up,
    down: migration_20261004_222941_members_area.down,
    name: '20261004_222941_members_area',
  },
  {
    up: migration_20261221_190659_remove_example.up,
    down: migration_20261221_190659_remove_example.down,
    name: '20261221_190659_remove_example',
  },
  {
    up: migration_20261222_123124_court_fields.up,
    down: migration_20261222_123124_court_fields.down,
    name: '20261222_123124_court_fields',
  },
  {
    up: migration_20261222_131005_add_facilities.up,
    down: migration_20261222_131005_add_facilities.down,
    name: '20261222_131005_add_facilities',
  },
  {
    up: migration_20261222_133213_court_facilities.up,
    down: migration_20261222_133213_court_facilities.down,
    name: '20261222_133213_court_facilities',
  },
  {
    up: migration_20261222_164602_racket_rental.up,
    down: migration_20261222_164602_racket_rental.down,
    name: '20261222_164602_racket_rental',
  },
  {
    up: migration_20261230_230501.up,
    down: migration_20261230_230501.down,
    name: '20261230_230501'
  },
];
