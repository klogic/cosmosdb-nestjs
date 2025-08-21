import { CosmosPartitionKey } from '@nestjs/azure-database';
// import { PartitionKeyDefinitionVersion, PartitionKeyKind } from '@azure/cosmos';

// @CosmosPartitionKey({
//   paths: ['/id'],
//   version: PartitionKeyDefinitionVersion.V1,
//   kind: PartitionKeyKind.MultiHash,
// })
@CosmosPartitionKey('id')
export class Domain {
  id?: string;
}
