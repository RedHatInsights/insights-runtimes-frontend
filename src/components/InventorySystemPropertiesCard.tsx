import React, { ReactNode } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Title,
} from '@patternfly/react-core';

const InventorySystemPropertiesCard = ({
  title,
  content,
  cardId = 'system-properties-card',
}: {
  title: string;
  content: ReactNode;
  cardId?: string;
}) => {
  return (
    <Card ouiaId={`${cardId}`} style={{ overflow: 'unset' }}>
      <CardHeader>
        <CardTitle>
          <Title headingLevel="h4" size="lg" ouiaId="SystemPropertiesCardTitle">
            {title}
          </Title>
        </CardTitle>
      </CardHeader>
      <CardBody>{content}</CardBody>
    </Card>
  );
};

export default InventorySystemPropertiesCard;
